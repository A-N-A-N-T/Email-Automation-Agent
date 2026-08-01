import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import DashboardHeader from "../../layouts/DashboardHeader";
import ComposePanel from "../../components/email/ComposePanel";
import PreviewPanel from "../../components/email/PreviewPanel";
import EmailProgress from "../../components/email/EmailProgress";

import { connectGoogle } from "../../services/googleApi";
import { getProfile } from "../../services/emailApi";
import { generateEmail, sendEmail } from "../../services/aiApi";
import { logoutUser } from "../../services/authApi";
import { logout } from "../../redux/slices/authSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [emailData, setEmailData] = useState({
    to: "",
    subject: "",
    body: "",
  });

  const [progressStep, setProgressStep] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [gmailProfile, setGmailProfile] = useState(null);
  const [isProfileLoading, setIsProfileLoading] = useState(false);

  // Auto-check Gmail connection on page load
  useEffect(() => {
    const checkGmailConnection = async () => {
      try {
        setIsProfileLoading(true);

        const response = await getProfile();

        setGmailProfile(response.data.data);
      } catch {
        setGmailProfile(null);
      } finally {
        setIsProfileLoading(false);
      }
    };

    checkGmailConnection();
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();

      dispatch(logout());

      toast.success("Logged out successfully.");

      navigate("/login");
    } catch {
      dispatch(logout());

      navigate("/login");
    }
  };

  const handleProfile = async () => {
    try {
      setIsProfileLoading(true);

      const response = await getProfile();

      setGmailProfile(response.data.data);

      toast.success("Gmail account connected successfully.");
    } catch (error) {
      setGmailProfile(null);

      toast.error(
        error?.response?.data?.message || "Something went wrong."
      );
    } finally {
      setIsProfileLoading(false);
    }
  };

  const handleGenerate = async (formData) => {
    try {
      setProgressStep(0);
      await new Promise((r) => setTimeout(r, 1200));

      setProgressStep(1);
      await new Promise((r) => setTimeout(r, 1200));

      setProgressStep(2);
      const response = await generateEmail(formData);

      console.log("AI Response:", response);

      setEmailData({
        to: formData.to,
        subject: response.data?.subject || "",
        body: response.data?.body || "",
      });

      setProgressStep(3);
      await new Promise((r) => setTimeout(r, 800));

      toast.success("Email Generated Successfully");

      setProgressStep(null);
    } catch (error) {
      setProgressStep(null);

      toast.error(
        error?.response?.data?.message || "Failed to Generate Email"
      );
    }
  };

  const handleSubjectChange = (e) => {
    setEmailData((prev) => ({
      ...prev,
      subject: e.target.value,
    }));
  };

  const handleBodyChange = (e) => {
    setEmailData((prev) => ({
      ...prev,
      body: e.target.value,
    }));
  };

  const handleSend = async () => {
    try {
      setIsSending(true);

      await sendEmail({
        to: emailData.to,
        subject: emailData.subject,
        body: emailData.body,
      });

      toast.success("Email sent successfully.");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to send email."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <DashboardHeader
        gmailProfile={gmailProfile}
        isProfileLoading={isProfileLoading}
        onLogout={handleLogout}
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold">
            Welcome back,
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              {user?.fullName}
            </span>
          </h1>

          <p className="mt-2 text-gray-400">{user?.email}</p>
        </motion.div>

        {progressStep !== null && (
          <div className="mb-8">
            <EmailProgress currentStep={progressStep} />
          </div>
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <ComposePanel
            user={user}
            onGenerate={handleGenerate}
            onProfile={handleProfile}
            onConnectGoogle={connectGoogle}
            gmailProfile={gmailProfile}
            isProfileLoading={isProfileLoading}
          />

          <PreviewPanel
            subject={emailData.subject}
            body={emailData.body}
            onSubjectChange={handleSubjectChange}
            onBodyChange={handleBodyChange}
            onSend={handleSend}
            isSending={isSending}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;