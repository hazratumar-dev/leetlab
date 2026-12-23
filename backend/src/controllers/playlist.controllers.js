import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Playlist } from "../models/Playlist.models.js";
import { ProblemPlaylist } from "../models/ProblemPlaylist.models.js";

const createPlaylist = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const userId = req.user._id;

  if (!name?.trim()) {
    throw new ApiError(400, "Playlist name is required");
  }

  const existingPlaylist = await Playlist.findOne({ name, userId });
  if (existingPlaylist) {
    throw new ApiError(409, "You already have a playlist with this name");
  }

  const playlist = await Playlist.create({
    name,
    description,
    userId,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, { playlist }, "successfully created playlist"));
});

const getAllPlaylistDetails = asyncHandler(async (req, res) => {
  const playlistDetails = await Playlist.find({
    userId: req.user._id,
  }).populate({
    path: "problems",
    populate: {
      path: "problemId",
    },
  });

  if (!playlistDetails) {
    throw new ApiError(
      404,
      "something went wrong while fetching playlist detail"
    );
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { playlistDetails },
        "fetched playlist detail successfully"
      )
    );
});

const getPlaylistDetails = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  const playlistDetails = await Playlist.findOne({
    _id: playlistId,
    userId: req.user._id,
  }).populate({
    path: "problems",
    populate: {
      path: "problemId",
    },
  });

  if (!playlistDetails) {
    throw new ApiError(404, "detail not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { playlistDetails }, "fetched details by a playlist")
    );
});

const addProblemToPlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;
  const { problemIds } = req.body;

  if (!Array.isArray(problemIds) || problemIds.length === 0) {
    throw new ApiError(400, "Invalid or missing problemIds");
  }

  // sirf apni playlist mein add kar sakte hain
  const existingPlaylist = await Playlist.findOne({
    _id: playlistId,
    userId: req.user._id,
  });

  if (!existingPlaylist) {
    throw new ApiError(404, "playlist not found");
  }

  // pehle se added ho to dobara nahi banega (upsert)
  const playlist = await Promise.all(
    problemIds.map((problemId) =>
      ProblemPlaylist.findOneAndUpdate(
        { playlistId, problemId },
        { $setOnInsert: { playlistId, problemId } },
        { upsert: true, returnDocument: "after" }
      )
    )
  );

  // playlist ke andar link save karna (yahi missing tha)
  await Playlist.updateOne(
    { _id: playlistId },
    { $addToSet: { problems: { $each: playlist.map((item) => item._id) } } }
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { playlist },
        "successfully add problem to the playlist"
      )
    );
});

const deletePlayList = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  const playlist = await Playlist.findOneAndDelete({
    _id: playlistId,
    userId: req.user._id,
  });

  if (!playlist) {
    throw new ApiError(404, "playlist not found");
  }

  await ProblemPlaylist.deleteMany({ playlistId });

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "playlist deleted successfully"));
});

const removeProblemFromPlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;
  const { problemIds } = req.body;

  if (!Array.isArray(problemIds) || problemIds.length === 0) {
    throw new ApiError(400, "Invalid or missing problemIds");
  }

  const playlist = await Playlist.findOne({
    _id: playlistId,
    userId: req.user._id,
  });

  if (!playlist) {
    throw new ApiError(404, "playlist not found");
  }

  const items = await ProblemPlaylist.find({
    playlistId,
    problemId: { $in: problemIds },
  });
  const itemIds = items.map((item) => item._id);

  const deleteProblems = await ProblemPlaylist.deleteMany({
    _id: { $in: itemIds },
  });

  await Playlist.updateOne(
    { _id: playlistId },
    { $pull: { problems: { $in: itemIds } } }
  );

  return res
    .status(200)
    .json(
      new ApiResponse(200, { deleteProblems }, "deleted problem successfully")
    );
});

export {
  createPlaylist,
  getAllPlaylistDetails,
  addProblemToPlaylist,
  removeProblemFromPlaylist,
  deletePlayList,
  getPlaylistDetails,
};
