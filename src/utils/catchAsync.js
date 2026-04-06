// ============================================
// CATCH ASYNC — Wrapper for Controller Functions
// ============================================
// WHY do we need this?
//
// Every async controller function needs a try/catch block
// to handle errors. Without this wrapper, you'd write:
//
//   const getUsers = async (req, res, next) => {
//     try {
//       const users = await userService.getAll();
//       res.json(users);
//     } catch (err) {
//       next(err);  // passes error to global error handler
//     }
//   };
//
// That try/catch repeats in EVERY controller. DRY violation!
//
// With catchAsync, you just write:
//
//   const getUsers = catchAsync(async (req, res, next) => {
//     const users = await userService.getAll();
//     res.json(users);
//   });
//
// If the async function throws, catchAsync automatically
// calls next(err), forwarding to the global error handler.
// ============================================

const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

module.exports = catchAsync;
