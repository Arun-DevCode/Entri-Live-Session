const { verifySignToken } = require("../utils/auth");
const { getUser } = require("../services/user.services");

async function reqValidator(req, res, next) {
  try {
    // Get Access Token
    const accessToken = req.headers.authorization;
    const token = accessToken?.split(" ")[1] ?? null

    if (!token)
      throw new Error("Invalid login. Please try to login again!");

    // Validation : Token
    const validPayload = verifySignToken(token ?? null);
    if (!validPayload) throw new Error("Access Denied! Please contact admin.");

    // check user exist
    const isUserFound = await getUser(validPayload.email ?? "");
    if (!isUserFound) throw new Error("No User Found! Pleasee register");

    next(); // req forward
  } catch (err) {
    return res
      .status(401)
      .json({ code: "ERR_INVALID_ACCESS", message: err.message });
  }
}

module.exports = {reqValidator};
