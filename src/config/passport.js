const passport = require("passport");
const FacebookStrategy = require("passport-facebook").Strategy;
const Users = require("../app/models/model"); // QUAN TRỌNG

/* ================== SERIALIZE ================== */
passport.serializeUser((user, done) => {
  console.log("✅ SERIALIZE:", user._id);
  done(null, user._id);
});

/* ================== DESERIALIZE ================== */
passport.deserializeUser(async (id, done) => {
  console.log("♻️ DESERIALIZE:", id);
  try {
    const user = await Users.User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

/* ================== FACEBOOK STRATEGY ================== */
passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FB_APP_ID,
      clientSecret: process.env.FB_APP_SECRET,
      callbackURL: "/auth/facebook/callback",
      profileFields: ["id", "displayName", "emails"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await Users.User.findOne({ facebookId: profile.id });

        if (!user) {
          user = await Users.User.create({
            facebookId: profile.id,
            username: profile.displayName,
            email: profile.emails?.[0]?.value || null,
            provider: "facebook",
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    },
  ),
);
