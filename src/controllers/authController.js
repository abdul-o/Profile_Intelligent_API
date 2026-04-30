const { v7: uuidv7 } = require("uuid");
const User = require("../models/User");
const {
  generateAccessToken,
  generateRefreshToken
} = require("../utils/token");
const jwt = require("jsonwebtoken");
// TEMP LOGIN (simulate GitHub)
exports.login = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({
        status: "error",
        message: "Username required"
      });
    }

    // Find or create user
    let user = await User.findOne({ username });

    if (!user) {
      user = await User.create({
        id: uuidv7(),
        github_id: uuidv7(),
        username,
        email: `${username}@example.com`,
        avatar_url: "",
        last_login_at: new Date()
      });
    }
    // Generate tokens
    const access_token = generateAccessToken(user);
    const refresh_token = generateRefreshToken(user);

    // 🔥 SAVE refresh token in DB
    user.refresh_token = refresh_token;
    await user.save();

    // return res.status(200).json({
    //   status: "success",
    //   access_token,
    //   refresh_token
    // });

    res.cookie("access_token", access_token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 3 * 60 * 1000
});

res.cookie("refresh_token", refresh_token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 5 * 60 * 1000
});

return res.status(200).json({
  status: "success",
  message: "Logged in"
});

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};


// exports.refreshToken = async (req, res) => {
//   console.log("Incoming:", refresh_token);

// const userCheck = await User.findOne({ id: decoded.userId });
// console.log("DB token:", userCheck?.refresh_token);
//   try {
//     // ✅ THIS LINE FIXES YOUR ERROR
//     const { refresh_token } = req.body;

//     if (!refresh_token) {
//       return res.status(400).json({
//         status: "error",
//         message: "Refresh token required"
//       });
//     }

//     // Verify token
//     const decoded = jwt.verify(
//       refresh_token,
//       process.env.JWT_REFRESH_SECRET
//     );

//     // Find user with matching token
//     const user = await User.findOne({
//       id: decoded.userId,
//       refresh_token
//     });

//     if (!user) {
//       return res.status(401).json({
//         status: "error",
//         message: "Invalid refresh token"
//       });
//     }

//     // Generate new tokens
//     const newAccessToken = jwt.sign(
//       { userId: user.id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "3m" }
//     );

//     const newRefreshToken = jwt.sign(
//       { userId: user.id },
//       process.env.JWT_REFRESH_SECRET,
//       { expiresIn: "5m" }
//     );

//     // Replace old refresh token
//     user.refresh_token = newRefreshToken;
//     await user.save();

//     return res.status(200).json({
//       status: "success",
//       access_token: newAccessToken,
//       refresh_token: newRefreshToken
//     });

//   } catch (error) {
//     return res.status(401).json({
//       status: "error",
//       message: "Invalid or expired refresh token"
//     });
//   }
// };



// exports.refreshToken = async (req, res) => {
//   try {
//     const { refresh_token } = req.body;

//     if (!refresh_token) {
//       return res.status(400).json({
//         status: "error",
//         message: "Refresh token required"
//       });
//     }

//     // Verify token
//     const decoded = jwt.verify(
//       refresh_token,
//       process.env.JWT_REFRESH_SECRET
//     );

//     const user = await User.findOne({
//       id: decoded.userId,
//       refresh_token
//     });

//     if (!user) {
//       return res.status(401).json({
//         status: "error",
//         message: "Invalid refresh token"
//       });
//     }

//     // 🔥 Invalidate old token
//     user.refresh_token = null;

//     // Generate new tokens
//     const newAccessToken = jwt.sign(
//       { userId: user.id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "3m" }
//     );

//     const newRefreshToken = jwt.sign(
//       { userId: user.id },
//       process.env.JWT_REFRESH_SECRET,
//       { expiresIn: "5m" }
//     );

//     // Save new refresh token
//     user.refresh_token = newRefreshToken;
//     await user.save();

//     return res.status(200).json({
//       status: "success",
//       access_token: newAccessToken,
//       refresh_token: newRefreshToken
//     });

//   } catch (error) {
//     return res.status(401).json({
//       status: "error",
//       message: "Invalid or expired refresh token"
//     });
//   }
// };


// exports.refreshToken = async (req, res) => {
//   console.log("Incoming token:", refresh_token);

//   console.log("User in DB:", await User.findOne({ id: decoded.userId }));

//   try {
//     const { refresh_token } = req.body;

//     if (!refresh_token) {
//       return res.status(400).json({
//         status: "error",
//         message: "Refresh token required"
//       });
//     }

//     // 🔐 Verify token FIRST
//     const decoded = jwt.verify(
//       refresh_token,
//       process.env.JWT_REFRESH_SECRET
//     );

//     // 🔍 Find user WITH matching token
//     const user = await User.findOne({
//       id: decoded.userId,
//       refresh_token
//     });

//     if (!user) {
//       return res.status(401).json({
//         status: "error",
//         message: "Invalid refresh token"
//       });
//     }

//     // ✅ Generate new tokens FIRST
//     const newAccessToken = jwt.sign(
//       { userId: user.id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "3m" }
//     );

//     const newRefreshToken = jwt.sign(
//       { userId: user.id },
//       process.env.JWT_REFRESH_SECRET,
//       { expiresIn: "5m" }
//     );

//     // 🔥 Replace old token with new one
//     user.refresh_token = newRefreshToken;
//     await user.save();

//     return res.status(200).json({
//       status: "success",
//       access_token: newAccessToken,
//       refresh_token: newRefreshToken
//     });

//   } catch (error) {
//     return res.status(401).json({
//       status: "error",
//       message: "Invalid or expired refresh token"
//     });
//   }
// };

exports.refreshToken = async (req, res) => {
  try {
    // ✅ MUST BE FIRST
    const { refresh_token } = req.body;

    if (!refresh_token) {
      return res.status(400).json({
        status: "error",
        message: "Refresh token required"
      });
    }

    // Verify token
    const decoded = jwt.verify(
      refresh_token,
      process.env.JWT_REFRESH_SECRET
    );

    // Find user
    const user = await User.findOne({ id: decoded.userId });

    if (!user || user.refresh_token !== refresh_token) {
      return res.status(401).json({
        status: "error",
        message: "Invalid refresh token"
      });
    }

    // Generate new tokens
    const newAccessToken = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "3m" }
    );

    const newRefreshToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "5m" }
    );

    // Replace token
    user.refresh_token = newRefreshToken;
    await user.save();

    return res.status(200).json({
      status: "success",
      access_token: newAccessToken,
      refresh_token: newRefreshToken
    });

  } catch (error) {
    return res.status(401).json({
      status: "error",
      message: "Invalid or expired refresh token"
    });
  }
};




exports.logout = async (req, res) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      return res.status(400).json({
        status: "error",
        message: "Refresh token required"
      });
    }

    const user = await User.findOne({ refresh_token });

    if (user) {
      user.refresh_token = null;
      await user.save();
    }

    return res.status(200).json({
      status: "success",
      message: "Logged out successfully"
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};


exports.githubAuth = (req, res) => {
  const url = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=user:email`;

  res.redirect(url);
};


const axios = require("axios");

exports.githubCallback = async (req, res) => {
  try {
    const code = req.query.code;

    // 1. Exchange code for access token
    const tokenRes = await axios.post(
      "https://github.com/login/oauth/access_token",
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code
      },
      {
        headers: { Accept: "application/json" }
      }
    );

    const accessToken = tokenRes.data.access_token;

    // 2. Get user info
    const userRes = await axios.get("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    const githubUser = userRes.data;

    // 3. Find or create user
    let user = await User.findOne({ github_id: githubUser.id });

    if (!user) {
      user = await User.create({
        id: uuidv7(),
        github_id: githubUser.id,
        username: githubUser.login,
        email: githubUser.email || `${githubUser.login}@github.com`,
        avatar_url: githubUser.avatar_url,
        role: "analyst"
      });
    }

    // 4. Generate tokens
    const access_token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "3m" }
    );

    const refresh_token = jwt.sign(
      { userId: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "5m" }
    );

    // 5. Save refresh token
    user.refresh_token = refresh_token;
    await user.save();

    // 6. Set cookies
    res.cookie("access_token", access_token, {
      httpOnly: true,
      sameSite: "lax"
    });

    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      sameSite: "lax"
    });

    // 7. Redirect to dashboard
    res.redirect("http://localhost:3000/dashboard");

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "GitHub OAuth failed"
    });
  }
};