import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { Submission } from "../models/Submission.models.js";

const getAllSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.find({
    userId: req.user._id,
  });

  if (!submission) {
    throw new ApiError(404, "submission not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, { submission }, "fetched all submission"));
});

const getSubmissionsForProblem = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { problemId } = req.params;

  const submission = await Submission.find({
    userId,
    problemId,
  });

  if (!submission) {
    throw new ApiError(404, "submission not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { submission }, "fetched submission of the problem")
    );
});

const getAllTheSubmissionsForProblem = asyncHandler(async (req, res) => {
  const { problemId } = req.params;

  const [total, accepted] = await Promise.all([
    Submission.countDocuments({ problemId }),
    Submission.countDocuments({ problemId, status: "Accepted" }),
  ]);

  const successRate = total ? Math.round((accepted / total) * 100) : null;

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { count: total, successRate },
        "fetched all submission of the problem"
      )
    );
});

export {
  getAllSubmission,
  getAllTheSubmissionsForProblem,
  getSubmissionsForProblem,
};
