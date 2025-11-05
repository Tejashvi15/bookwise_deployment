import JWT from "jsonwebtoken";

export const requireSignIn = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).send({
        success: false,
        message: "Authentication failed: No token provided or header is malformed.",
      });
    }

    // Extract the token from the header
    const token = authHeader.split(" ")[1];
    
    // Verify the extracted token
    const decode = JWT.verify(token, process.env.JWT_SECRET);
    
    req.user = decode;
    next();

  } catch (error) {
    console.log(error);
    res.status(401).send({
      success: false,
      message: "Authentication failed: Invalid Token.",
      error: error.message,
    });
  }
};