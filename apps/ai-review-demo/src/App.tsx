import * as React from "react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  FormField,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Textarea,
  toast,
} from "@vision71/ui";
import {
  CheckCircle2,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
  XCircle,
} from "lucide-react";
import {
  AIDecisionHistory,
  AIReviewActions,
  AIReviewField,
  AISlowResponseState,
  AIStatusBadge,
  AISuggestionCard,
  AIUnavailableState,
  type AIDecisionRecord,
  type AIReviewStatus,
} from "./components/ai";

type NavSection =
  | "overview"
  | "contact-classification"
  | "message-draft"
  | "category-suggestion"
  | "component-library"
  | "decision-history"
  | "guidelines";

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "contact-classification", label: "Contact Classification" },
  { id: "message-draft", label: "Message Draft" },
  { id: "category-suggestion", label: "Category Suggestions" },
  { id: "component-library", label: "Component Library" },
  { id: "decision-history", label: "Decision History" },
  { id: "guidelines", label: "Guidelines" },
];

const INITIAL_HISTORY: AIDecisionRecord[] = [
  {
    id: "dec-1",
    scenario: "Contact Classification",
    subject: "Ahmed Khan",
    originalSuggestion: "Potential Buyer",
    finalValue: "Potential Buyer",
    suggestionOrigin: "AI",
    decisionMaker: "Human",
    decision: "Accepted",
    timestamp: "2026-12-17 09:42",
    status: "Accepted",
  },
  {
    id: "dec-2",
    scenario: "Contact Classification",
    subject: "Sara Ahmed",
    originalSuggestion: "High Priority",
    finalValue: "Medium Priority",
    suggestionOrigin: "AI",
    decisionMaker: "Human",
    decision: "Edited",
    timestamp: "2026-12-17 10:05",
    status: "Edited",
  },
  {
    id: "dec-3",
    scenario: "Contact Classification",
    subject: "Bilal Raza",
    originalSuggestion: "Supplier",
    finalValue: "Not applied",
    suggestionOrigin: "AI",
    decisionMaker: "Human",
    decision: "Rejected",
    timestamp: "2026-12-17 10:18",
    status: "Rejected",
  },
  {
    id: "dec-4",
    scenario: "Category Suggestion",
    subject: "Fatima Noor",
    originalSuggestion: "Manufacturing",
    finalValue: "Manufacturing",
    suggestionOrigin: "AI",
    decisionMaker: "Human",
    decision: "Accepted",
    timestamp: "2026-12-17 10:30",
    status: "Accepted",
  },
];

const CATEGORY_LIST = [
  "Manufacturing",
  "Agriculture",
  "Technology",
  "Retail",
  "Healthcare",
  "Logistics",
  "Other",
];

const REVIEW_TOAST_ID = "ai-review-action-toast";

function notify(type: "success" | "error" | "info", message: string) {
  toast[type](message, { id: REVIEW_TOAST_ID, duration: 3000 });
}

function nowTimestamp() {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

export function App() {
  const [active, setActive] = React.useState<NavSection>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [dark, setDark] = React.useState(false);
  const [history, setHistory] = React.useState<AIDecisionRecord[]>(INITIAL_HISTORY);

  // Scenario 1: Contact Classification (Lead71-style)
  const [contactStatus, setContactStatus] = React.useState<AIReviewStatus>("Awaiting Review");
  const [contactEditing, setContactEditing] = React.useState(false);
  const [contactLoading, setContactLoading] = React.useState(false);
  const [contactError, setContactError] = React.useState(false);
  const [contactCategory, setContactCategory] = React.useState("Potential Buyer");
  const [contactIndustry, setContactIndustry] = React.useState("Industrial Equipment");
  const [contactPriority, setContactPriority] = React.useState("High");

  // Scenario 2: Message Draft
  const [draftStatus, setDraftStatus] = React.useState<AIReviewStatus>("Awaiting Review");
  const [draftEditing, setDraftEditing] = React.useState(false);
  const [draftSubject, setDraftSubject] = React.useState("Following up after FoodAg Pakistan");
  const [draftBody, setDraftBody] = React.useState(
    "Hello Sara,\n\nIt was a pleasure connecting with you at FoodAg Pakistan. We would like to learn more about GreenFarm Solutions and explore potential opportunities to work together.\n\nPlease let us know a convenient time for a follow-up discussion.\n\nBest regards,\nVision71 Team"
  );

  // Scenario 3: Category Suggestion
  const [catStatus, setCatStatus] = React.useState<AIReviewStatus>("Awaiting Review");
  const [catEditing, setCatEditing] = React.useState(false);
  const [catValue, setCatValue] = React.useState("Manufacturing");
  const [catSubValue, setCatSubValue] = React.useState("Industrial Machinery");

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const recordDecision = (entry: Omit<AIDecisionRecord, "id" | "timestamp">) => {
    setHistory((prev) => [
      {
        id: `dec-${Date.now()}`,
        timestamp: nowTimestamp(),
        ...entry,
      },
      ...prev,
    ]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <span className="inline-flex size-7 items-center justify-center rounded-[var(--radius-md)] bg-primary text-xs font-bold text-primary-foreground">
                V71
              </span>
              <span className="font-semibold tracking-tight">AI Review Patterns</span>
              <Badge variant="outline" className="hidden sm:inline-flex">
                Synthetic Demo
              </Badge>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            aria-label="Toggle theme"
            onClick={() => setDark((d) => !d)}
            leftIcon={dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          >
            <span className="hidden sm:inline">{dark ? "Light" : "Dark"}</span>
          </Button>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-6 sm:px-6">
        {/* Sidebar */}
        <aside
          aria-label="AI Review Patterns navigation"
          className={`${
            mobileMenuOpen
              ? "fixed inset-y-14 left-0 z-30 block w-64 border-r border-border bg-card p-4 overflow-y-auto"
              : "hidden"
          } lg:sticky lg:top-20 lg:block lg:h-[calc(100vh-6rem)] lg:w-60 lg:shrink-0 lg:overflow-y-auto`}
        >
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActive(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`rounded-[var(--radius-md)] px-3 py-2 text-left text-sm transition-colors ${
                  active === item.id
                    ? "bg-primary font-medium text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 space-y-8 pb-16">
          {active === "overview" && (
            <section className="space-y-6">
              <div className="space-y-2">
                <Badge variant="info">Human-in-the-Loop UI Patterns</Badge>
                <h1 className="text-3xl font-bold tracking-tight">AI Review Patterns</h1>
                <p className="max-w-2xl text-muted-foreground">
                  Reusable interface patterns for reviewing AI-generated suggestions while keeping people in control.
                </p>
              </div>

              <Alert variant="info">
                <Sparkles className="size-4" aria-hidden="true" />
                <AlertTitle>Synthetic Demonstration Metrics</AlertTitle>
                <AlertDescription>
                  These figures (72 Accepted + 31 Edited + 15 Rejected + 10 Awaiting Review = 128 Total) are synthetic demonstration data—not actual Lead71 production usage statistics.
                </AlertDescription>
              </Alert>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  { label: "Total Suggestions", value: 128 },
                  { label: "Accepted", value: 72 },
                  { label: "Edited", value: 31 },
                  { label: "Rejected", value: 15 },
                  { label: "Awaiting Review", value: 10 },
                ].map((m) => (
                  <Card key={m.label}>
                    <CardHeader className="pb-2">
                      <CardDescription>{m.label}</CardDescription>
                      <CardTitle className="text-2xl">{m.value}</CardTitle>
                    </CardHeader>
                  </Card>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card interactive onClick={() => setActive("contact-classification")}>
                  <CardHeader>
                    <CardTitle>1. Contact Classification</CardTitle>
                    <CardDescription>Lead71-style exhibition contact classification review.</CardDescription>
                  </CardHeader>
                </Card>
                <Card interactive onClick={() => setActive("message-draft")}>
                  <CardHeader>
                    <CardTitle>2. Message Draft</CardTitle>
                    <CardDescription>Review and edit AI-drafted follow-up messages.</CardDescription>
                  </CardHeader>
                </Card>
                <Card interactive onClick={() => setActive("category-suggestion")}>
                  <CardHeader>
                    <CardTitle>3. Category Suggestions</CardTitle>
                    <CardDescription>Structured industry and subcategory recommendations.</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </section>
          )}

          {active === "contact-classification" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">Lead71-Style Contact Classification</h1>
                  <p className="text-muted-foreground">
                    Primary demonstration: AI proposes a lead classification; the user accepts, edits, or rejects.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setContactLoading((l) => !l);
                      setContactError(false);
                    }}
                  >
                    {contactLoading ? "Stop Slow Response" : "Simulate Slow Response"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setContactError((e) => !e);
                      setContactLoading(false);
                    }}
                  >
                    {contactError ? "Restore AI" : "Simulate AI Unavailable"}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setContactStatus("Awaiting Review");
                      setContactEditing(false);
                      setContactLoading(false);
                      setContactError(false);
                      setContactCategory("Potential Buyer");
                      setContactIndustry("Industrial Equipment");
                      setContactPriority("High");
                    }}
                  >
                    Reset
                  </Button>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                    <CardDescription>Imported exhibition lead</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div><span className="text-muted-foreground">Name:</span> <strong>Ahmed Khan</strong></div>
                    <div><span className="text-muted-foreground">Company:</span> PakTech Industries</div>
                    <div><span className="text-muted-foreground">Email:</span> ahmed.khan@example.com</div>
                    <div><span className="text-muted-foreground">Phone:</span> +92 300 1234567</div>
                    <div><span className="text-muted-foreground">Event:</span> FoodAg Pakistan 2026</div>
                    <div><span className="text-muted-foreground">Source:</span> Business Card Import</div>
                  </CardContent>
                </Card>

                <div className="lg:col-span-2">
                  <AISuggestionCard
                    title="AI Classification Suggestion"
                    description="The contact appears to represent a business involved in industrial equipment procurement."
                    status={contactLoading ? "Processing" : contactError ? "AI Unavailable" : contactStatus}
                    aiLabel="Suggested by AI"
                    notice="This classification was suggested by AI. Please review it before applying."
                    source="Lead71 Classification"
                    timestamp="Just now"
                    loading={contactLoading}
                    error={contactError}
                    onRetry={() => {
                      setContactError(false);
                      notify("info", "AI classification restored.");
                    }}
                    onCancelLoading={() => setContactLoading(false)}
                    onManualEntry={() => {
                      setContactLoading(false);
                      setContactError(false);
                      setContactEditing(true);
                    }}
                    footer={
                      contactEditing ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => {
                              setContactEditing(false);
                              setContactStatus("Edited");
                              recordDecision({
                                scenario: "Contact Classification",
                                subject: "Ahmed Khan",
                                originalSuggestion: "Potential Buyer / Industrial Equipment / High",
                                finalValue: `${contactCategory} / ${contactIndustry} / ${contactPriority}`,
                                suggestionOrigin: "AI",
                                decisionMaker: "Human",
                                decision: "Edited",
                                status: "Edited",
                              });
                              notify("success", "Classification updated and saved as Human Edited.");
                            }}
                          >
                            Save Edited Classification
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setContactEditing(false)}>
                            Cancel
                          </Button>
                        </div>
                      ) : contactStatus === "Awaiting Review" ? (
                        <AIReviewActions
                          onAccept={() => {
                            setContactStatus("Accepted");
                            recordDecision({
                              scenario: "Contact Classification",
                              subject: "Ahmed Khan",
                              originalSuggestion: "Potential Buyer",
                              finalValue: contactCategory,
                              suggestionOrigin: "AI",
                              decisionMaker: "Human",
                              decision: "Accepted",
                              status: "Accepted",
                            });
                            notify("success", "Classification reviewed and accepted.");
                          }}
                          onEdit={() => setContactEditing(true)}
                          onReject={() => {
                            setContactStatus("Rejected");
                            recordDecision({
                              scenario: "Contact Classification",
                              subject: "Ahmed Khan",
                              originalSuggestion: "Potential Buyer",
                              finalValue: "Not applied",
                              suggestionOrigin: "AI",
                              decisionMaker: "Human",
                              decision: "Rejected",
                              status: "Rejected",
                            });
                            notify("error", "AI classification rejected and not applied.");
                          }}
                        />
                      ) : null
                    }
                  >
                    <div className="grid gap-3 sm:grid-cols-3">
                      <AIReviewField
                        label="Category"
                        aiValue="Potential Buyer"
                        humanValue={contactCategory}
                        isEditing={contactEditing}
                        status={
                          contactStatus === "Accepted"
                            ? "accepted"
                            : contactStatus === "Edited"
                            ? "edited"
                            : "ai"
                        }
                        onChange={setContactCategory}
                      />
                      <AIReviewField
                        label="Industry"
                        aiValue="Industrial Equipment"
                        humanValue={contactIndustry}
                        isEditing={contactEditing}
                        status={
                          contactStatus === "Accepted"
                            ? "accepted"
                            : contactStatus === "Edited"
                            ? "edited"
                            : "ai"
                        }
                        onChange={setContactIndustry}
                      />
                      <AIReviewField
                        label="Priority"
                        aiValue="High"
                        humanValue={contactPriority}
                        isEditing={contactEditing}
                        status={
                          contactStatus === "Accepted"
                            ? "accepted"
                            : contactStatus === "Edited"
                            ? "edited"
                            : "ai"
                        }
                        onChange={setContactPriority}
                      />
                    </div>

                    {contactStatus === "Accepted" && (
                      <Alert variant="success">
                        <CheckCircle2 className="size-4" aria-hidden="true" />
                        <AlertTitle>Reviewed and accepted by the user</AlertTitle>
                        <AlertDescription>
                          The AI-suggested classification has been approved and recorded in decision history.
                        </AlertDescription>
                      </Alert>
                    )}
                    {contactStatus === "Rejected" && (
                      <Alert variant="destructive">
                        <XCircle className="size-4" aria-hidden="true" />
                        <AlertTitle>Suggestion rejected</AlertTitle>
                        <AlertDescription>
                          The AI suggestion was not applied. Original contact information is preserved.
                        </AlertDescription>
                      </Alert>
                    )}
                  </AISuggestionCard>
                </div>
              </div>
            </section>
          )}

          {active === "message-draft" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">AI-Generated Message Draft</h1>
                <p className="text-muted-foreground">
                  Follow-up draft for Sara Ahmed (GreenFarm Solutions — FoodAg Pakistan 2026). No messages are sent.
                </p>
              </div>

              <AISuggestionCard
                title="Follow-up Message Draft"
                description="Recipient: Sara Ahmed (GreenFarm Solutions)"
                status={draftStatus}
                aiLabel="AI-Generated Draft"
                notice="This message was drafted by AI. Review and edit it before using."
                footer={
                  draftEditing ? (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          setDraftEditing(false);
                          setDraftStatus("Edited");
                          recordDecision({
                            scenario: "Message Draft",
                            subject: "Sara Ahmed",
                            originalSuggestion: "Following up after FoodAg Pakistan",
                            finalValue: draftSubject,
                            suggestionOrigin: "AI",
                            decisionMaker: "Human",
                            decision: "Edited",
                            status: "Edited",
                          });
                          notify("success", "Draft saved as Human Edited.");
                        }}
                      >
                        Save Edited Draft
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setDraftEditing(false)}>
                        Cancel
                      </Button>
                    </div>
                  ) : draftStatus === "Awaiting Review" ? (
                    <AIReviewActions
                      acceptLabel="Accept Draft"
                      editLabel="Edit Draft"
                      rejectLabel="Reject Draft"
                      onAccept={() => {
                        setDraftStatus("Accepted");
                        recordDecision({
                          scenario: "Message Draft",
                          subject: "Sara Ahmed",
                          originalSuggestion: "Following up after FoodAg Pakistan",
                          finalValue: draftSubject,
                          suggestionOrigin: "AI",
                          decisionMaker: "Human",
                          decision: "Accepted",
                          status: "Accepted",
                        });
                        notify("success", "Draft marked as Human Approved (not sent).");
                      }}
                      onEdit={() => setDraftEditing(true)}
                      onReject={() => {
                        setDraftStatus("Rejected");
                        recordDecision({
                          scenario: "Message Draft",
                          subject: "Sara Ahmed",
                          originalSuggestion: "Following up after FoodAg Pakistan",
                          finalValue: "Not applied",
                          suggestionOrigin: "AI",
                          decisionMaker: "Human",
                          decision: "Rejected",
                          status: "Rejected",
                        });
                        notify("error", "Draft rejected.");
                      }}
                    />
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setDraftStatus("Awaiting Review");
                        setDraftEditing(false);
                      }}
                    >
                      Reset Draft
                    </Button>
                  )
                }
              >
                {draftEditing ? (
                  <div className="space-y-4">
                    <FormField label="Subject" htmlFor="draft-subject">
                      <Input
                        id="draft-subject"
                        value={draftSubject}
                        onChange={(e) => setDraftSubject(e.target.value)}
                      />
                    </FormField>
                    <FormField label="Message" htmlFor="draft-body">
                      <Textarea
                        id="draft-body"
                        rows={6}
                        value={draftBody}
                        onChange={(e) => setDraftBody(e.target.value)}
                      />
                    </FormField>
                  </div>
                ) : (
                  <div className="space-y-3 rounded-[var(--radius-md)] border border-border bg-surface p-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Subject: </span>
                      <strong>{draftSubject}</strong>
                    </div>
                    <Separator />
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{draftBody}</pre>
                  </div>
                )}
              </AISuggestionCard>
            </section>
          )}

          {active === "category-suggestion" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">AI Category Suggestion</h1>
                <p className="text-muted-foreground">
                  Record: <strong>Industrial Pump Manufacturing</strong>
                </p>
              </div>

              <AISuggestionCard
                title="Category Recommendation"
                description="Based on the available business information, this record appears to belong to the manufacturing industry."
                status={catStatus}
                aiLabel="AI-Generated"
                notice="Please review this category recommendation before accepting it."
                footer={
                  catEditing ? (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          setCatEditing(false);
                          setCatStatus("Edited");
                          recordDecision({
                            scenario: "Category Suggestion",
                            subject: "Industrial Pump Manufacturing",
                            originalSuggestion: "Manufacturing / Industrial Machinery",
                            finalValue: `${catValue} / ${catSubValue}`,
                            suggestionOrigin: "AI",
                            decisionMaker: "Human",
                            decision: "Edited",
                            status: "Edited",
                          });
                          notify("success", "Category updated.");
                        }}
                      >
                        Save Category
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setCatEditing(false)}>
                        Cancel
                      </Button>
                    </div>
                  ) : catStatus === "Awaiting Review" ? (
                    <AIReviewActions
                      onAccept={() => {
                        setCatStatus("Accepted");
                        recordDecision({
                          scenario: "Category Suggestion",
                          subject: "Industrial Pump Manufacturing",
                          originalSuggestion: "Manufacturing",
                          finalValue: catValue,
                          suggestionOrigin: "AI",
                          decisionMaker: "Human",
                          decision: "Accepted",
                          status: "Accepted",
                        });
                        notify("success", "Category accepted.");
                      }}
                      onEdit={() => setCatEditing(true)}
                      onReject={() => {
                        setCatStatus("Rejected");
                        recordDecision({
                          scenario: "Category Suggestion",
                          subject: "Industrial Pump Manufacturing",
                          originalSuggestion: "Manufacturing",
                          finalValue: "Not applied",
                          suggestionOrigin: "AI",
                          decisionMaker: "Human",
                          decision: "Rejected",
                          status: "Rejected",
                        });
                        notify("error", "Category rejected.");
                      }}
                    />
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setCatStatus("Awaiting Review")}>
                      Reset
                    </Button>
                  )
                }
              >
                {catEditing ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Category" htmlFor="cat-select">
                      <Select value={catValue} onValueChange={setCatValue}>
                        <SelectTrigger id="cat-select">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORY_LIST.map((c) => (
                            <SelectItem key={c} value={c}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormField>
                    <FormField label="Subcategory" htmlFor="cat-sub">
                      <Input
                        id="cat-sub"
                        value={catSubValue}
                        onChange={(e) => setCatSubValue(e.target.value)}
                      />
                    </FormField>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-3">
                    <AIReviewField
                      label="Category"
                      aiValue="Manufacturing"
                      humanValue={catValue}
                      status={catStatus === "Edited" ? "edited" : catStatus === "Accepted" ? "accepted" : "ai"}
                    />
                    <AIReviewField
                      label="Subcategory"
                      aiValue="Industrial Machinery"
                      humanValue={catSubValue}
                      status={catStatus === "Edited" ? "edited" : catStatus === "Accepted" ? "accepted" : "ai"}
                    />
                    <AIReviewField
                      label="Priority"
                      aiValue="Medium"
                      status={catStatus === "Accepted" ? "accepted" : "ai"}
                    />
                  </div>
                )}
              </AISuggestionCard>
            </section>
          )}

          {active === "component-library" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Component Library</h1>
                <p className="text-muted-foreground">
                  7 reusable, configurable AI-review components built on <code>@vision71/ui</code>.
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>AIStatusBadge</CardTitle>
                  <CardDescription>All 6 required review states with icons and labels.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {(
                    [
                      "Awaiting Review",
                      "Accepted",
                      "Edited",
                      "Rejected",
                      "AI Unavailable",
                      "Processing",
                    ] as const
                  ).map((s) => (
                    <AIStatusBadge key={s} status={s} />
                  ))}
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>AIUnavailableState</CardTitle>
                    <CardDescription>Honest failure state with manual entry and retry.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AIUnavailableState
                      onManualEntry={() => notify("info", "Switched to manual entry")}
                      onRetry={() => notify("info", "Retrying AI service")}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>AISlowResponseState</CardTitle>
                    <CardDescription>Non-blocking slow response with manual alternative.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AISlowResponseState
                      onManualEntry={() => notify("info", "Continuing manually")}
                      onCancel={() => notify("info", "Cancelled")}
                    />
                  </CardContent>
                </Card>
              </div>
            </section>
          )}

          {active === "decision-history" && (
            <section className="space-y-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Decision History</h1>
                <p className="text-muted-foreground">
                  Session-based record of AI suggestions and human decisions (synthetic demo state).
                </p>
              </div>
              <AIDecisionHistory records={history} />
            </section>
          )}

          {active === "guidelines" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Pattern Guidelines</h1>
                <p className="text-muted-foreground">
                  Core principle: <strong>AI proposes. Human reviews. Human decides.</strong>
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-success">DO</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p>• Clearly label AI-generated content.</p>
                    <p>• Make Accept, Edit, and Reject equally understandable.</p>
                    <p>• Preserve the original AI suggestion when edited.</p>
                    <p>• Allow users to continue manually when AI is unavailable.</p>
                    <p>• Record user decisions in session history.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-destructive">DON&apos;T</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p>• Automatically apply AI suggestions without explicit action.</p>
                    <p>• Hide the fact that content came from AI.</p>
                    <p>• Make rejection difficult to find.</p>
                    <p>• Block users when AI is unavailable or slow.</p>
                    <p>• Present uncertain AI output as confirmed facts.</p>
                  </CardContent>
                </Card>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
