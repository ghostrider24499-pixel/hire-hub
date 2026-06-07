const User = require("../models/User");

exports.getProfile = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            user: req.user
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const {
            phone,
            college,
            skills,
            bio,
            companyName,
            companyWebsite,
            industry,
            companyDescription
        } = req.body;

        const user = await User.findById(req.user._id);

        user.phone = phone || user.phone;
        user.college = college || user.college;
        user.bio = bio || user.bio;

        user.companyName = companyName || user.companyName;
        user.companyWebsite = companyWebsite || user.companyWebsite;
        user.industry = industry || user.industry;
        user.companyDescription =
            companyDescription || user.companyDescription;

        if (skills) {
            user.skills = skills.split(",").map(skill => skill.trim());
        }

        if (req.files) {
            if (req.files.resume) {
                user.resume = req.files.resume[0].filename;
            }

            if (req.files.avatar) {
                user.avatar = req.files.avatar[0].filename;
            }
        }

        if (req.file && req.file.fieldname === "companyLogo") {
            user.companyLogo = req.file.filename;
        }

        await user.save();

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};