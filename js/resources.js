/* ==========================================================================
   FOSS — Resource Data Layer
   Loads data/resources.json once and exposes helpers for every page.
   ========================================================================== */

const FOSSData = (() => {
  let cache = null;
  let loading = null;

  async function load() {
    if (cache) return cache;
    if (loading) return loading;
    loading = fetch('data/resources.json')
      .then(r => {
        if (!r.ok) throw new Error('Failed to load resources.json (' + r.status + ')');
        return r.json();
      })
      .then(json => {
        cache = (json.resources || []).filter(r => r.verified === true);
        return cache;
      })
      .catch(err => {
        console.error('[FOSS] resource load error:', err);
        cache = [];
        return cache;
      });
    return loading;
  }

  function all() {
    return cache || [];
  }

  function byId(id) {
    return all().find(r => r.id === id);
  }

  function byType(type) {
    return all().filter(r => r.type === type);
  }

  function byCategory(category) {
    return all().filter(r => r.category === category);
  }

  function featured() {
    return all().filter(r => r.featured === true);
  }

  function trending(limit = 10) {
    return all()
      .filter(r => typeof r.trending === 'number')
      .sort((a, b) => a.trending - b.trending)
      .slice(0, limit);
  }

  function latest(limit = 12) {
    return [...all()]
      .filter(r => r.addedDate)
      .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
      .slice(0, limit);
  }

  function categoryCounts() {
    const map = {};
    all().forEach(r => { map[r.category] = (map[r.category] || 0) + 1; });
    return map;
  }

  function typeCounts() {
    const map = {};
    all().forEach(r => { map[r.type] = (map[r.type] || 0) + 1; });
    return map;
  }

  function uniqueValues(field) {
    const set = new Set();
    all().forEach(r => {
      const v = r[field];
      if (Array.isArray(v)) v.forEach(x => set.add(x));
      else if (v) set.add(v);
    });
    return [...set].sort();
  }

  return { load, all, byId, byType, byCategory, featured, trending, latest, categoryCounts, typeCounts, uniqueValues };
})();
