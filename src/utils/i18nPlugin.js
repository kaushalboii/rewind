import { I18N } from '../data/i18n';

function resolveKey(obj, path) {
  const normalized = path.replace(/\[(\d+)\]/g, '.$1');
  return normalized.split('.').reduce((acc, part) => (acc != null ? acc[part] : undefined), obj);
}

export const i18nPlugin = {
  install(app) {
    const $t = (key) => {
      const val = resolveKey(I18N, key);
      return val !== undefined ? val : key;
    };
    const $tm = (key) => {
      const val = resolveKey(I18N, key);
      return Array.isArray(val) ? val : [];
    };
    app.config.globalProperties.$t = $t;
    app.config.globalProperties.$tm = $tm;
    app.provide('i18n', { $t, $tm });
  },
};
