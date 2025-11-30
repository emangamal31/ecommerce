const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "secret123"; // خليها نفس اللي في login/register

// ================== REGISTER ==================
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // التحقق من الحقول
    if (!name || !email || !password) {
      return res.status(400).json({ message: "كل الحقول مطلوبة" });
    }

    // التحقق إن المستخدم موجود ولا لأ
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "البريد الإلكتروني مستخدم بالفعل" });
    }

    // تشفير الباسورد
    const hashedPassword = await bcrypt.hash(password, 10);

    // إنشاء مستخدم جديد
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    // إنشاء توكن JWT
    const token = jwt.sign({ id: newUser._id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      message: "تم التسجيل بنجاح ✅",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("❌ Error in registerUser:", error);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
};

// ================== LOGIN ==================
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // البحث عن المستخدم
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ message: "بيانات الدخول غير صحيحة" });
    }

    // مقارنة الباسورد
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "بيانات الدخول غير صحيحة" });
    }

    // إنشاء توكن JWT
    const token = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "تم تسجيل الدخول بنجاح ✅",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("❌ Error in loginUser:", error);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
};

// ================== VERIFY TOKEN ==================
exports.verifyUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "لا يوجد توكن" });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "توكن غير صالح" });
      }

      // نجيب بيانات المستخدم من الداتا بيز
      const user = await User.findById(decoded.id).select("-password");

      if (!user) {
        return res.status(404).json({ message: "المستخدم غير موجود" });
      }

      res.json({ user });
    });
  } catch (error) {
    console.error("❌ Error in verifyUser:", error);
    res.status(500).json({ message: "خطأ في السيرفر" });
  }
};
