import userRoute from './userRoute';

/**
 * Central route initializer — mount all routers here.
 * @param {import('express').Application} app
 */
const initRoutes = (app) => {
  app.use('/api/v1/user', userRoute);

  // 404 fallback
  app.use((req, res) => {
    res.status(404).json({
      EC: -1,
      EM: `Route [${req.method}] ${req.originalUrl} not found`,
      DT: '',
    });
  });
};

export default initRoutes;
