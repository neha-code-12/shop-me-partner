// export { default as SignIn } from "./sign-in";
// export { default as SignUp } from "./sign-up";
// export { default as Onboarding } from "./onboarding";
// export { default as Dashboard } from "./dashboard";
// export { default as Products } from "./products";
// export { default as TeamManagement } from "./team-management";
// export { default as Transaction } from "./transaction";
// export { default as Profile } from "./profile";
// export { default as About } from "./about";
// export { default as Privacy } from "./privacy";
// export { default as Faq } from "./faq";
// export { default as Terms } from "./terms";
// export {default as ContactUs} from "./contact-us"

import { lazy, Suspense } from "react";
import { CircularProgress } from "../components";

const LazySignIn = lazy(() => import("./sign-in"));
const LazySignUp = lazy(() => import("./sign-up"));
const LazyOnboarding = lazy(() => import("./onboarding"));
const LazyDashboard = lazy(() => import("./dashboard"));
const LazyProducts = lazy(() => import("./products"));
const LazyTeamManagement = lazy(() => import("./team-management"));
const LazyTransaction = lazy(() => import("./transaction"));
const LazyProfile = lazy(() => import("./profile"));
const LazyAbout = lazy(() => import("./about"));
const LazyPrivacy = lazy(() => import("./privacy"));
const LazyFaq = lazy(() => import("./faq"));
const LazyTerms = lazy(() => import("./terms"));
const LazyContactUs = lazy(() => import("./contact-us"));

export const ContactUs = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyContactUs {...props} />
  </Suspense>
);

export const SignIn = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazySignIn {...props} />
  </Suspense>
);

export const SignUp = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazySignUp {...props} />
  </Suspense>
);
export const Onboarding = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyOnboarding {...props} />
  </Suspense>
);
export const Dashboard = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyDashboard {...props} />
  </Suspense>
);
export const Products = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyProducts {...props} />
  </Suspense>
);
export const TeamManagement = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyTeamManagement {...props} />
  </Suspense>
);
export const Transaction = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyTransaction {...props} />
  </Suspense>
);
export const Profile = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyProfile {...props} />
  </Suspense>
);
export const About = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyAbout {...props} />
  </Suspense>
);
export const Privacy = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyPrivacy {...props} />
  </Suspense>
);
export const Faq = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyFaq {...props} />
  </Suspense>
);
export const Terms = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyTerms {...props} />
  </Suspense>
);
