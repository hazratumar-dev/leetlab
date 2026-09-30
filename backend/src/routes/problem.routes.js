import express from "express";
import { verifyJWT, verifyPermission } from "../middleware/auth.middleware.js";
import { UserRoleEnum } from "../utils/constant.js";
import {
  createProblem,
  getProblems,
  getProblemById,
  updateProblem,
  getSolvedProblem,
  deleteProblemById,
} from "../controllers/problem.controllers.js";

const router = express.Router();

router.use(verifyJWT);

router
  .route("/create-problem")
  .post(verifyPermission(UserRoleEnum.ADMIN), createProblem);
router.route("/get-problems").get(getProblems);
router.route("/get-problem/:problemId").get(getProblemById);
router
  .route("/update-problem/:problemId")
  .patch(verifyPermission(UserRoleEnum.ADMIN), updateProblem);
router
  .route("/delete-problem/:problemId")
  .delete(verifyPermission(UserRoleEnum.ADMIN), deleteProblemById);
router
    .route("/solved-problem")
    .get(getSolvedProblem)

export default router;
