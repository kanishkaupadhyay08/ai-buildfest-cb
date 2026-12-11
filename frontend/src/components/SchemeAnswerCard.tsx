import React, { useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Gift,
  Info,
  Landmark,
  ListOrdered,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { TRANSLATIONS } from "../i18n/translations";
import { parseStructuredAnswer } from "../services/answerParser";
import {
  ChatMessage,
  FeedbackCategory,
  SupportedLanguageCode,
} from "../types/api";

interface SchemeAnswerCardProps {
  message: ChatMessage;
  uiLanguage: SupportedLanguageCode;
  feedbackEnabled: boolean;
  onSubmitFeedback: (
    messageId: string,
    helpful: boolean,
    category?: FeedbackCategory,
    comment?: string
  ) => Promise<void>;
  onLoadDemoPreview?: (messageId: string, queryText: string, lang: SupportedLanguageCode) => void;
}

const FEEDBACK_CATEGORIES: FeedbackCategory[] = [
  "accuracy",
  "language_quality",
  "relevance",
  "completeness",
  "other",
];

export const SchemeAnswerCard: React.FC<SchemeAnswerCardProps> = ({
  message,
  uiLanguage,
  feedbackEnabled,
  onSubmitFeedback,
  onLoadDemoPreview,
}) => {
  const cardLang: SupportedLanguageCode =
    message.language === "hi" || message.language === "mr"
      ? message.language
      : uiLanguage;
  const copy = TRANSLATIONS[cardLang].answerCard;
  const assistantCopy = TRANSLATIONS[uiLanguage].assistant;

  const [pendingHelpfulChoice, setPendingHelpfulChoice] = useState<
    boolean | null
  >(null);
  const [selectedCategory, setSelectedCategory] = useState<
    FeedbackCategory | ""
  >("");
  const [comment, setComment] = useState("");

  if (!message.response) {
    return null;
  }

  const parsed = parseStructuredAnswer(
    message.response.answer,
    message.response.sources
  );

  const hasSources =
    Array.isArray(message.response.sources) &&
    message.response.sources.length > 0;

  const isPlaceholderOnly =
    message.origin === "backend-placeholder" &&
    parsed.rawTextFallback !== undefined;

  const handleThumbClick = async (helpful: boolean) => {
    if (message.feedbackState?.submitted || message.feedbackState?.submitting) {
      return;
    }
    if (helpful) {
      await onSubmitFeedback(message.id, true);
    } else {
      // Allow optional reason for "Not Helpful" while still permitting instant submit
      setPendingHelpfulChoice(false);
    }
  };

  const handleDetailedFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pendingHelpfulChoice === null) return;
    await onSubmitFeedback(
      message.id,
      pendingHelpfulChoice,
      selectedCategory || undefined,
      comment.trim() || undefined
    );
    setPendingHelpfulChoice(null);
  };

  const handleSkipDetails = async () => {
    if (pendingHelpfulChoice === null) return;
    await onSubmitFeedback(message.id, pendingHelpfulChoice);
    setPendingHelpfulChoice(null);
  };

  return (
    <article
      lang={cardLang}
      className="civic-card overflow-hidden border-civic-border bg-white shadow-card"
    >
      {/* Origin Status Banner for Placeholder or Offline Demo */}
      {message.origin === "offline-demo" && (
        <div className="flex items-start gap-2.5 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
          <AlertTriangle
            className="h-4 w-4 text-saffron-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <span className="font-bold">{assistantCopy.demoBannerTitle}: </span>
            <span>{assistantCopy.demoBannerText}</span>
          </div>
        </div>
      )}

      {message.origin === "backend-placeholder" && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200 bg-sky-50 px-4 py-2.5 text-xs text-navy-900">
          <div className="flex items-start gap-2">
            <Info
              className="h-4 w-4 text-navy-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <span className="font-bold">
                {assistantCopy.placeholderBannerTitle}:{" "}
              </span>
              <span>{assistantCopy.placeholderBannerText}</span>
            </div>
          </div>
          {onLoadDemoPreview && message.queryText && (
            <button
              type="button"
              onClick={() =>
                onLoadDemoPreview(
                  message.id,
                  message.queryText || "",
                  cardLang
                )
              }
              className="rounded border border-navy-700 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-navy-50 shrink-0"
            >
              {assistantCopy.loadDemoPreviewBtn}
            </button>
          )}
        </div>
      )}

      {/* Scheme Name Header */}
      <div className="border-b border-civic-border bg-navy-50/60 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Landmark
              className="h-4 w-4 text-navy-900 shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs font-bold uppercase tracking-wider text-navy-700">
              {copy.schemeNameLabel}
            </span>
          </div>
          {parsed.lastUpdated && (
            <div className="inline-flex items-center gap-1.5 rounded bg-white px-2.5 py-1 text-[11px] font-medium text-civic-secondary border border-civic-border">
              <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {copy.lastUpdated}: {parsed.lastUpdated}
              </span>
            </div>
          )}
        </div>

        {parsed.schemeName && (
          <h3 className="mt-1.5 text-base sm:text-lg font-bold text-navy-950">
            {parsed.schemeName}
          </h3>
        )}
      </div>

      {/* Structured Sections */}
      <div className="p-4 sm:p-5 space-y-5">
        {/* Raw prose fallback when backend returns unstructured text */}
        {parsed.rawTextFallback && (
          <div
            className={`text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
              isPlaceholderOnly
                ? "rounded-md border border-dashed border-civic-border bg-civic-bg p-3.5 text-civic-secondary italic"
                : "text-civic-text"
            }`}
          >
            {parsed.rawTextFallback}
          </div>
        )}

        {/* Overview */}
        {parsed.overview && (
          <section>
            <h4 className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <Info className="h-4 w-4 text-navy-700 shrink-0" aria-hidden="true" />
              <span>{copy.overview}</span>
            </h4>
            <p className="mt-1.5 text-sm sm:text-[15px] text-civic-text leading-relaxed">
              {parsed.overview}
            </p>
          </section>
        )}

        {/* Eligibility & Benefits Grid */}
        {(parsed.eligibility || parsed.benefits) && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {parsed.eligibility && (
              <section className="rounded-md border border-civic-border bg-civic-bg p-3.5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-navy-900">
                  <BadgeCheck
                    className="h-4 w-4 text-civic-green shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.eligibility}</span>
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-civic-text">
                  {parsed.eligibility.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-civic-green shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {parsed.benefits && (
              <section className="rounded-md border border-civic-border bg-civic-bg p-3.5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-navy-900">
                  <Gift
                    className="h-4 w-4 text-saffron-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.benefits}</span>
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-civic-text">
                  {parsed.benefits.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-saffron-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* Required Documents */}
        {parsed.requiredDocuments && (
          <section className="rounded-md border border-civic-border bg-white p-3.5">
            <h4 className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <FileCheck2
                className="h-4 w-4 text-navy-700 shrink-0"
                aria-hidden="true"
              />
              <span>{copy.requiredDocuments}</span>
            </h4>
            <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-civic-text">
              {parsed.requiredDocuments.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded bg-civic-bg px-2.5 py-2 border border-civic-border/70"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-civic-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Application Process */}
        {parsed.applicationProcess && (
          <section>
            <h4 className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <ListOrdered
                className="h-4 w-4 text-navy-700 shrink-0"
                aria-hidden="true"
              />
              <span>{copy.applicationProcess}</span>
            </h4>
            <ol className="mt-2.5 space-y-2 text-sm text-civic-text">
              {parsed.applicationProcess.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Where to Apply */}
        {parsed.whereToApply && (
          <section className="rounded-md border border-navy-100 bg-navy-50/50 p-3.5">
            <h4 className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <Building2
                className="h-4 w-4 text-navy-700 shrink-0"
                aria-hidden="true"
              />
              <span>{copy.whereToApply}</span>
            </h4>
            <p className="mt-1.5 text-sm text-navy-950 leading-relaxed">
              {parsed.whereToApply}
            </p>
          </section>
        )}

        {/* Official Source Links */}
        {hasSources && (
          <section className="border-t border-civic-border pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-civic-secondary">
              {copy.officialSources}
            </h4>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {message.response.sources.map((source, idx) => (
                <div
                  key={`${source.url ?? source.title ?? idx}`}
                  className="rounded-md border border-emerald-200 bg-emerald-50/40 p-3 flex flex-col justify-between gap-2"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-navy-950">
                      {source.title || source.url || copy.officialSources}
                    </p>
                    {source.snippet && (
                      <p className="mt-1 text-xs text-civic-secondary line-clamp-2">
                        {source.snippet}
                      </p>
                    )}
                  </div>
                  {source.url && (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-civic-green hover:underline break-all"
                    >
                      <span>{copy.openSourceLink}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Feedback & Mandatory Disclaimer Footer */}
      <div className="border-t border-civic-border bg-civic-bg px-4 py-3.5 sm:px-5 space-y-3">
        {feedbackEnabled && (
          <div>
            {message.feedbackState?.submitted ? (
              <div className="flex items-center gap-2 text-xs font-medium text-civic-green">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.feedbackThanks}</span>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-civic-secondary">
                    {copy.helpfulPrompt}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={message.feedbackState?.submitting}
                      onClick={() => void handleThumbClick(true)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-civic-border bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-emerald-50 hover:border-emerald-300 hover:text-civic-green transition-colors disabled:opacity-50"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.helpfulBtn}</span>
                    </button>
                    <button
                      type="button"
                      disabled={message.feedbackState?.submitting}
                      onClick={() => void handleThumbClick(false)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                        pendingHelpfulChoice === false
                          ? "border-saffron-600 bg-saffron-50 text-saffron-700"
                          : "border-civic-border bg-white text-navy-900 hover:bg-amber-50 hover:border-amber-300"
                      }`}
                    >
                      <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.notHelpfulBtn}</span>
                    </button>
                  </div>
                </div>

                {pendingHelpfulChoice === false && (
                  <form
                    onSubmit={(e) => void handleDetailedFeedbackSubmit(e)}
                    className="rounded-md border border-civic-border bg-white p-3 space-y-2.5"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {FEEDBACK_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() =>
                            setSelectedCategory((prev) =>
                              prev === cat ? "" : cat
                            )
                          }
                          className={`rounded px-2.5 py-1 text-xs font-medium border transition-colors ${
                            selectedCategory === cat
                              ? "border-navy-900 bg-navy-900 text-white"
                              : "border-civic-border bg-civic-bg text-civic-secondary hover:text-navy-900"
                          }`}
                        >
                          {copy.feedbackCategories[cat]}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      maxLength={500}
                      placeholder={copy.feedbackCommentPlaceholder}
                      className="w-full rounded-md border border-civic-border px-3 py-2 text-xs text-civic-text focus:border-navy-700 focus:outline-none"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => void handleSkipDetails()}
                        className="rounded px-3 py-1.5 text-xs font-medium text-civic-secondary hover:bg-civic-muted"
                      >
                        {copy.feedbackSkip}
                      </button>
                      <button
                        type="submit"
                        disabled={message.feedbackState?.submitting}
                        className="civic-btn-primary py-1.5 px-3 text-xs"
                      >
                        {copy.feedbackSubmit}
                      </button>
                    </div>
                  </form>
                )}

                {message.feedbackState?.errorMessage && (
                  <p className="text-xs text-red-700">
                    {message.feedbackState.errorMessage}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mandatory Translated Disclaimer */}
        <p className="border-t border-civic-border/70 pt-2.5 text-[11px] sm:text-xs text-civic-secondary leading-relaxed">
          {copy.disclaimer}
        </p>
      </div>
    </article>
  );
};
