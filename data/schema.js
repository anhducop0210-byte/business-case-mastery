/**
 * Unified Content Database Schema & Cross-Reference Registry (Phase E4)
 * Aggregates all 6 content entities:
 *   asset · module · framework · casetype · quiz · case
 * Provides:
 *   - Unified stable-ID lookup (getById / getByType / getByTag)
 *   - Cross-module relation resolvers (getRelatedForCase / getRelatedForQuiz / getRelatedForModule)
 *   - User Progress Relational Join (joinUserProgress)
 *   - Referential integrity audit (validateIntegrity)
 */
(function (global) {
  "use strict";

  const SCHEMA_VERSION = 2;

  function buildIndex() {
    const all = [];
    const byId = Object.create(null);
    const byType = {
      asset: [],
      module: [],
      framework: [],
      casetype: [],
      quiz: [],
      case: []
    };
    const byTag = Object.create(null);
    const duplicateIds = [];

    function register(entity) {
      if (!entity || !entity.id || !entity.entityType) return;
      if (byId[entity.id]) {
        duplicateIds.push({ id: entity.id, prevType: byId[entity.id].entityType, nextType: entity.entityType });
        return;
      }
      byId[entity.id] = entity;
      all.push(entity);
      if (byType[entity.entityType]) byType[entity.entityType].push(entity);
      (Array.isArray(entity.tags) ? entity.tags : []).forEach(function (t) {
        const key = String(t).toLowerCase();
        if (!byTag[key]) byTag[key] = [];
        byTag[key].push(entity);
      });
    }

    (global.BCM_ASSETS || []).forEach(register);
    const content = global.BCM_CONTENT || {};
    (content.MODULE_META || []).forEach(register);
    (content.FRAMEWORKS || []).forEach(register);
    (content.CASETYPES || []).forEach(register);
    const quizzes = global.BCM_QUIZZES || {};
    Object.keys(quizzes).forEach(function (cat) {
      (quizzes[cat] || []).forEach(register);
    });
    (global.CASE_INTERVIEWS || []).forEach(register);

    return { all: all, byId: byId, byType: byType, byTag: byTag, duplicateIds: duplicateIds };
  }

  let _cache = null;
  function idx() {
    if (!_cache) _cache = buildIndex();
    return _cache;
  }

  function resolveList(ids, expectedType) {
    const map = idx().byId;
    const out = [];
    const seen = Object.create(null);
    (Array.isArray(ids) ? ids : []).forEach(function (id) {
      if (seen[id]) return;
      const item = map[id];
      if (item && (!expectedType || item.entityType === expectedType)) {
        seen[id] = true;
        out.push(item);
      }
    });
    return out;
  }

  function getById(id) {
    return idx().byId[id] || null;
  }

  function getByType(type) {
    return (idx().byType[type] || []).slice();
  }

  function getByTag(tag) {
    return (idx().byTag[String(tag || "").toLowerCase()] || []).slice();
  }

  function getRelatedForCase(caseId) {
    const c = getById(caseId);
    if (!c) return { assets: [], modules: [], quizzes: [] };
    const assets = (global.BCMContentIndex && global.BCMContentIndex.getRelatedDocsFor)
      ? global.BCMContentIndex.getRelatedDocsFor(caseId)
      : resolveList(c.relatedAssets, "asset");
    const modules = resolveList(c.relatedModules, "module");
    const tagSet = Object.create(null);
    (c.tags || []).forEach(function (t) { tagSet[String(t).toLowerCase()] = true; });
    const quizzes = getByType("quiz").filter(function (q) {
      return (q.tags || []).some(function (t) { return tagSet[String(t).toLowerCase()]; });
    }).slice(0, 3);
    return { assets: assets, modules: modules, quizzes: quizzes };
  }

  function getRelatedForQuiz(quizId) {
    const q = getById(quizId);
    if (!q) return { assets: [], modules: [], cases: [] };
    const assets = (global.BCMContentIndex && global.BCMContentIndex.getRelatedDocsFor)
      ? global.BCMContentIndex.getRelatedDocsFor(quizId)
      : resolveList(q.relatedAssets, "asset");
    const modules = resolveList(q.relatedModules, "module");
    const tagSet = Object.create(null);
    (q.tags || []).forEach(function (t) { tagSet[String(t).toLowerCase()] = true; });
    const cases = getByType("case").filter(function (c) {
      return (c.tags || []).some(function (t) { return tagSet[String(t).toLowerCase()]; });
    }).slice(0, 3);
    return { assets: assets, modules: modules, cases: cases };
  }

  function getRelatedForModule(moduleId) {
    const m = getById(moduleId);
    if (!m) return { assets: [], quizzes: [], cases: [] };
    const assets = (global.BCMContentIndex && global.BCMContentIndex.getRelatedDocsFor)
      ? global.BCMContentIndex.getRelatedDocsFor(moduleId)
      : resolveList(m.relatedAssets, "asset");
    return {
      assets: assets,
      quizzes: resolveList(m.relatedQuizzes, "quiz"),
      cases: resolveList(m.relatedCases, "case")
    };
  }

  function joinUserProgress(snapshot) {
    const snap = snapshot && typeof snapshot === "object" ? snapshot : {};
    const done = snap.done || {};
    const quizScores = snap.quizScores || {};
    const caseProgress = snap.caseProgress || {};
    const assetsRead = snap.assetsRead || {};

    const learningModules = getByType("module").filter(function (m) {
      return m.group === "learn" || m.group === "selfstudy" || m.group === "interactive" || m.group === "practice";
    });
    const modulesJoined = learningModules.map(function (m) {
      return {
        id: m.id,
        title: m.title,
        group: m.group,
        completed: Boolean(done[m.id])
      };
    });

    const quizzesJoined = getByType("quiz").map(function (q) {
      return {
        id: q.id,
        category: q.category,
        title: q.title,
        bestPct: quizScores[q.id] != null ? Number(quizScores[q.id]) : null
      };
    });

    const casesJoined = getByType("case").map(function (c) {
      const cp = caseProgress[c.id] || null;
      return {
        id: c.id,
        code: c.code,
        track: c.track,
        title: c.title,
        bestScore: cp ? cp.bestScore : null,
        totalSteps: cp ? cp.totalSteps : (c.steps ? c.steps.length : 6),
        attempts: cp ? cp.attempts : 0
      };
    });

    const assetsJoined = getByType("asset").map(function (a) {
      const ar = assetsRead[a.id] || null;
      return {
        id: a.id,
        cat: a.cat,
        title: a.title,
        readCount: ar ? ar.count : 0,
        lastReadAt: ar ? ar.lastReadAt : 0
      };
    });

    return {
      schemaVersion: SCHEMA_VERSION,
      summary: {
        modulesDone: modulesJoined.filter(function (m) { return m.completed; }).length,
        modulesTotal: modulesJoined.length,
        quizzesAttempted: quizzesJoined.filter(function (q) { return q.bestPct !== null; }).length,
        quizzesTotal: quizzesJoined.length,
        casesCompleted: casesJoined.filter(function (c) { return c.attempts > 0; }).length,
        casesTotal: casesJoined.length,
        assetsRead: assetsJoined.filter(function (a) { return a.readCount > 0; }).length,
        assetsTotal: assetsJoined.length
      },
      modules: modulesJoined,
      quizzes: quizzesJoined,
      cases: casesJoined,
      assets: assetsJoined
    };
  }

  function validateIntegrity() {
    const contentCheck = (global.BCMContentIndex && global.BCMContentIndex.validate)
      ? global.BCMContentIndex.validate()
      : { ok: true, missingFields: [], badViewer: [] };

    _cache = null;
    const store = idx();
    const danglingRefs = [];
    const missingMeta = [];
    const reqFields = ["id", "entityType", "tags", "createdAt", "author"];

    store.all.forEach(function (ent) {
      reqFields.forEach(function (f) {
        if (ent[f] === undefined || ent[f] === null || ent[f] === "") {
          missingMeta.push({ id: ent.id, field: f });
        }
      });
      [
        ["relatedAssets", "asset"],
        ["relatedModules", null],
        ["relatedQuizzes", "quiz"],
        ["relatedCases", "case"]
      ].forEach(function (pair) {
        const list = ent[pair[0]];
        if (!Array.isArray(list)) return;
        list.forEach(function (refId) {
          const target = store.byId[refId];
          if (!target || (pair[1] && target.entityType !== pair[1])) {
            danglingRefs.push({ from: ent.id, field: pair[0], refId: refId });
          }
        });
      });
    });

    const ok =
      store.duplicateIds.length === 0 &&
      danglingRefs.length === 0 &&
      missingMeta.length === 0 &&
      contentCheck.ok;
    return {
      ok: ok,
      schemaVersion: SCHEMA_VERSION,
      totalEntities: store.all.length,
      counts: {
        asset: store.byType.asset.length,
        module: store.byType.module.length,
        framework: store.byType.framework.length,
        casetype: store.byType.casetype.length,
        quiz: store.byType.quiz.length,
        case: store.byType.case.length
      },
      duplicateIds: store.duplicateIds,
      danglingRefs: danglingRefs,
      missingMeta: missingMeta,
      contentIndexCheck: contentCheck
    };
  }

  global.BCMData = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    getById: getById,
    getByType: getByType,
    getByTag: getByTag,
    getRelatedForCase: getRelatedForCase,
    getRelatedForQuiz: getRelatedForQuiz,
    getRelatedForModule: getRelatedForModule,
    joinUserProgress: joinUserProgress,
    validateIntegrity: validateIntegrity,
    rebuildIndex: function () { _cache = null; return idx(); }
  };
})(window);
