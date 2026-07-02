const URL = require("../Model/url.js");
const { nanoid } = require("nanoid");

const handleCreateShortIdUrl = async (req, res) => {
  const body = req.body;
  if (!body.url) return res.status(400).json({ Error: "Url is Needed" });
  const ShortId = nanoid(8);
  const Result = await URL.create({
    ShortId: ShortId,
    redirectURL: body.url,
    VisitHistory: [],
    createdBy : req.user._id,
  });
  return res.status(200).render("Home",{ShortId : ShortId});
};

const handleGetShortId = async (req, res) => {
  const shortId = req.params.shortId;
  const result = await URL.findOneAndUpdate(
    { ShortId: shortId },
    { $push: { VisitHistory: { timestamp: Date.now() } } },
    { new: true }
  );
  if (!result) return res.status(404).json({ error: "Short URL not found" });
  res.redirect(result.redirectURL);
};

const handleAnalyticsByshortId = async (req, res) => {
  const shortId = req.params.shortid;
  const result = await URL.findOne({ ShortId: shortId });
  if (!result) return res.status(404).json({ error: "Short URL not found" });
  return res.status(200).json({
    TotalClickCount: result.VisitHistory.length,
    VisitHistory: result.VisitHistory,
  });
};

module.exports = { handleCreateShortIdUrl, handleGetShortId, handleAnalyticsByshortId };
