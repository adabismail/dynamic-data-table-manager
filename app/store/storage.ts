// eslint-disable-next-line @typescript-eslint/no-var-requires
const createWebStorage: any = require('redux-persist/lib/storage/createWebStorage').default || require('redux-persist/lib/storage/createWebStorage');

const createNoopStorage = () => {
  return {
    getItem(_key: string) {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: any) {
      return Promise.resolve(value);
    },
    removeItem(_key: string) {
      return Promise.resolve();
    },
  };
};

const storage =
  typeof window !== 'undefined'
    ? createWebStorage('local')
    : createNoopStorage();

export default storage;