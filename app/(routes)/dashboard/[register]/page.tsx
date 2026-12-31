"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  ChevronLeft,
  User,
  Mail,
  Phone,
  Building2,
  GraduationCap,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { PuffLoader } from "react-spinners";
import { toast } from "sonner";

const EventRegistrationPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId");

  // All hooks must be called before any conditional return
  const events = useQuery(api.events.getAllEvents);
  const register = useMutation(api.registrations.createRegistration);

  const [selectedEventId, setSelectedEventId] = useState<string>(eventId || "");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    yearOfStudy: "",
    comments: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Set selected event from URL param once events load
  useEffect(() => {
    if (eventId && events?.some((e) => e._id.toString() === eventId)) {
      setSelectedEventId(eventId);
    }
  }, [eventId, events]);

  // Loading state
  if (!events) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <div className="flex flex-col items-center text-center">
          <PuffLoader color="#2563eb" size={72} />
          <p className="mt-5 text-lg font-medium text-neutral-800 dark:text-neutral-200">
            Preparing registration...
          </p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Fetching available campus events
          </p>
        </div>
      </div>
    );
  }

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!selectedEventId) {
      newErrors.event = "Please select an event";
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Phone number must be 10 digits";
    }
    if (!formData.college.trim()) {
      newErrors.college = "College or organization is required";
    }
    if (!formData.yearOfStudy) {
      newErrors.yearOfStudy = "Please select your year of study";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !selectedEventId) return;

    try {
      setIsSubmitting(true);

      await register({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        college: formData.college.trim(),
        yearOfStudy: formData.yearOfStudy,
        comments: formData.comments.trim() || undefined,
        eventId: selectedEventId as any,
      });

      setSubmitSuccess(true);
      toast.success("Registration Successful!", {
        description: "Your spot has been reserved.",
      });
    } catch (error: any) {
      const message = error?.message || "Something went wrong";

      if (message.includes("already registered")) {
        toast.error("Already Registered", {
          description: "You have already registered for this event.",
        });
      } else if (message.includes("Event not found")) {
        toast.error("Event Not Found", {
          description: "This event may have been removed.",
        });
      } else {
        toast.error("Registration Failed", {
          description: message,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitSuccess(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      college: "",
      yearOfStudy: "",
      comments: "",
    });
    setErrors({});
  };

  const selectedEvent = events.find(
    (e) => e._id.toString() === selectedEventId,
  );

  const inputBase = (hasError: boolean) =>
    `w-full rounded-xl border bg-white py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-all focus:outline-none focus:ring-2 dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500 ${
      hasError
        ? "border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/70 dark:bg-red-950/20"
        : "border-neutral-200 hover:border-neutral-300 focus:border-blue-500 focus:ring-blue-500/20 dark:border-neutral-800 dark:hover:border-neutral-700"
    }`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-50 px-4 py-10 dark:bg-neutral-950">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent dark:from-blue-600/15" />

      <div className="mx-auto max-w-5xl">
        {/* Top bar */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="mb-5 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm font-medium text-neutral-600 shadow-sm transition hover:border-neutral-300 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Events
          </Link>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl dark:text-white">
                  Event Registration
                </h1>
                <p className="text-sm text-neutral-500 md:text-base dark:text-neutral-400">
                  Reserve your seat in under a minute
                </p>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              Verified Digital Certificate Included
            </div>
          </div>
        </div>

        {/* Success Screen */}
        {submitSuccess ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-xl sm:p-12 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
              You&apos;re Registered!
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base dark:text-neutral-400">
              We&apos;ve confirmed your spot
              {selectedEvent ? (
                <>
                  {" "}
                  for{" "}
                  <span className="font-semibold text-neutral-900 dark:text-white">
                    {selectedEvent.title}
                  </span>
                </>
              ) : null}
              . A confirmation will be sent to{" "}
              <span className="font-medium text-blue-600 dark:text-blue-400">
                {formData.email}
              </span>
              .
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={() => router.push("/dashboard")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700"
              >
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                Register Another Person
              </button>
            </div>
          </div>
        ) : (
          /* Main 2-Column Layout */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left: Form Card */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-xl shadow-neutral-200/40 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Event Selection */}
                  <div>
                    <label
                      htmlFor="event"
                      className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                    >
                      Select Event <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="event"
                      name="event"
                      value={selectedEventId}
                      onChange={(e) => {
                        setSelectedEventId(e.target.value);
                        if (errors.event) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.event;
                            return next;
                          });
                        }
                      }}
                      className={`${inputBase(Boolean(errors.event))} px-4`}
                    >
                      <option value="">-- Choose an event --</option>
                      {events.map((event) => (
                        <option key={event._id} value={event._id.toString()}>
                          {event.title} —{" "}
                          {new Date(event.startDate).toLocaleDateString()} (
                          {event.startTime})
                        </option>
                      ))}
                    </select>
                    {errors.event && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.event}
                      </p>
                    )}
                  </div>

                  <div className="h-px w-full bg-neutral-100 dark:bg-neutral-800" />

                  {/* Personal Information */}
                  <div>
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Attendee Details
                    </h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            className={`${inputBase(Boolean(errors.fullName))} pl-10 pr-4`}
                            placeholder="Ankit Sharma"
                          />
                        </div>
                        {errors.fullName && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`${inputBase(Boolean(errors.email))} pl-10 pr-4`}
                            placeholder="you@college.edu"
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`${inputBase(Boolean(errors.phone))} pl-10 pr-4`}
                            placeholder="9876543210"
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* College / Organization */}
                      <div>
                        <label
                          htmlFor="college"
                          className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          College / Organization{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                          <input
                            type="text"
                            id="college"
                            name="college"
                            value={formData.college}
                            onChange={handleInputChange}
                            className={`${inputBase(Boolean(errors.college))} pl-10 pr-4`}
                            placeholder="University Name"
                          />
                        </div>
                        {errors.college && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {errors.college}
                          </p>
                        )}
                      </div>

                      {/* Year of Study */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="yearOfStudy"
                          className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          Year of Study <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <GraduationCap className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                          <select
                            id="yearOfStudy"
                            name="yearOfStudy"
                            value={formData.yearOfStudy}
                            onChange={handleInputChange}
                            className={`${inputBase(Boolean(errors.yearOfStudy))} pl-10 pr-4`}
                          >
                            <option value="">Select Year</option>
                            <option value="1st">1st Year</option>
                            <option value="2nd">2nd Year</option>
                            <option value="3rd">3rd Year</option>
                            <option value="4th">4th Year</option>
                            <option value="5th">5th Year</option>
                            <option value="graduate">Graduate</option>
                            <option value="faculty">Faculty / Staff</option>
                          </select>
                        </div>
                        {errors.yearOfStudy && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {errors.yearOfStudy}
                          </p>
                        )}
                      </div>

                      {/* Comments */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="comments"
                          className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          Comments or Questions{" "}
                          <span className="font-normal text-neutral-400">
                            (Optional)
                          </span>
                        </label>
                        <textarea
                          id="comments"
                          name="comments"
                          rows={3}
                          value={formData.comments}
                          onChange={handleInputChange}
                          className={`${inputBase(false)} px-4`}
                          placeholder="Any special requirements, team name, or questions?"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Submitting Registration...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Complete Registration
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-xs text-neutral-500 dark:text-neutral-400">
                      By registering, you agree to receive event updates from
                      the organizers.
                    </p>
                  </div>
                </form>
              </div>
            </div>

            {/* Right: Sticky Summary Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
              {/* Live Event Preview */}
              <div className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-lg shadow-neutral-200/40 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-100">
                    <Sparkles className="h-3.5 w-3.5" />
                    Selected Event
                  </div>
                  <h3 className="mt-1 text-lg font-bold leading-snug">
                    {selectedEvent
                      ? selectedEvent.title
                      : "No event selected yet"}
                  </h3>
                </div>

                <div className="p-5">
                  {selectedEvent ? (
                    <div className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                          <Calendar className="h-4 w-4" />
                        </div>
                        <span>
                          {new Date(selectedEvent.startDate).toLocaleDateString(
                            "en-US",
                            {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                          <Clock className="h-4 w-4" />
                        </div>
                        <span>{selectedEvent.startTime}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                          {selectedEvent.locationType === "online" ? (
                            <Video className="h-4 w-4" />
                          ) : (
                            <MapPin className="h-4 w-4" />
                          )}
                        </div>
                        {selectedEvent.locationType === "online" &&
                        selectedEvent.onlineLink ? (
                          <a
                            href={selectedEvent.onlineLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                          >
                            Online Event (Join Link)
                          </a>
                        ) : selectedEvent.locationType === "physical" &&
                          selectedEvent.physicalLocation ? (
                          <span>{selectedEvent.physicalLocation}</span>
                        ) : (
                          <span className="text-neutral-500">Location TBA</span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                      Pick an event from the dropdown to preview its date, time,
                      and venue details here.
                    </p>
                  )}
                </div>
              </div>

              {/* Quick Tips */}
              <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-5 dark:border-blue-900/40 dark:bg-blue-950/25">
                <h3 className="mb-3 text-sm font-semibold text-blue-900 dark:text-blue-300">
                  Quick Registration Tips
                </h3>
                <ul className="space-y-2.5 text-xs leading-relaxed text-blue-800 dark:text-blue-300/90">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    Double-check your email — your confirmation and certificate
                    are sent there.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    Seats can fill quickly for workshops and hackathons.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    Need changes later? Reach out to the event organizer.
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventRegistrationPage;
