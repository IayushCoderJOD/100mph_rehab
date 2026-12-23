import { DAY_LABEL, DAY_SHORT } from '@/data/calendar';
import { CATEGORY_LABEL } from '@/data/categories';

const plural = (count: number, one: string, many: string) => (count === 1 ? one : many);

/**
 * Every line of the app's own English, by screen. This is the source of truth:
 * hi.ts is typed against it, so a line added here and not translated there is
 * a type error rather than a gap someone finds in the clinic.
 *
 * A line that carries a value is a function, so each language can put the
 * value where its grammar wants it, and handle its own plurals.
 *
 * Content the practice writes (exercises, lessons, routines) is not here; its
 * translations live in content.hi.ts.
 */
export const en = {
  language: {
    label: 'Language',
    note: 'Choose the language the app is shown in.',
    choose: 'Choose language',
  },

  common: {
    tryAgain: 'Try again',
    cancel: 'Cancel',
    close: 'Close',
    loading: 'Loading',
    notGiven: 'Not given',
    noLocation: 'No location noted.',
    yourPhysio: 'Your physio',
    email: 'Email',
    phone: 'Phone',
    age: 'Age',
    height: 'Height',
    weight: 'Weight',
    joined: 'Joined',
    cm: (value: number) => `${value} cm`,
    kg: (value: number) => `${value} kg`,
    memberSince: (date: string) => `Member since ${date}`,
    trainingDays: (count: number) => `${count} training day${plural(count, '', 's')}`,
    daySplit: (count: number) => `${count} training day${plural(count, '', 's')} · ${7 - count} rest`,
    missingPrescriptions: (days: string) => `Every exercise needs a prescription. Check ${days}.`,
    missingActivity: (days: string) => `Every note needs an activity. Check ${days}.`,
    /** What a day holds, e.g. "4 exercises · 1 note". Empty for a rest day. */
    dayContents: (exercises: number, notes: number) =>
      [
        exercises > 0 ? `${exercises} exercise${plural(exercises, '', 's')}` : '',
        notes > 0 ? `${notes} note${plural(notes, '', 's')}` : '',
      ]
        .filter(Boolean)
        .join(' · '),
    /** How a list of names is run together in a sentence. */
    listSeparator: ', ',
    lastCheckIns: (count: number) => `Last ${count} check-ins · lower is better`,
    weekAvg: '7-day avg',
    dayStreak: 'Day streak',
    checkIns: 'Check-ins',
    onPlan4Weeks: 'On plan · 4 wks',
    painTrend: 'Pain Trend',
    recentCheckIns: 'Recent Check-Ins',
    levelWithLastWeek: 'Level with the week before.',
  },

  tabs: {
    index: 'Home',
    clients: 'Clients',
    library: 'Exercise Library',
    plan: 'Plan',
    progress: 'Progress',
    learn: 'Learn',
    settings: 'Settings',
  } as Record<string, string>,

  days: {
    long: DAY_LABEL,
    short: DAY_SHORT,
  },

  categories: CATEGORY_LABEL,

  roles: {
    member: 'Member',
    admin: 'Admin',
  },

  userStatus: {
    active: 'Active',
    invited: 'Invited',
    suspended: 'Suspended',
  },

  /** By the server's stable error code, plus the few the app raises itself. */
  errors: {
    invalid_credentials: 'That email and password do not match an account.',
    account_suspended: 'This account has been suspended. Please contact your coach.',
    too_many_attempts: 'Too many attempts. Please wait a few minutes and try again.',
    email_already_exists: 'An account with that email already exists.',
    phone_already_exists: 'An account with that phone number already exists.',
    password_too_weak: 'Passwords need at least 8 characters.',
    current_password_incorrect: 'Your current password is not right.',
    reset_token_invalid: 'That reset link is invalid or has expired.',
    program_not_found: 'That program no longer exists.',
    exercise_not_found: 'One of those exercises is no longer in the catalogue.',
    schedule_invalid_day: 'One of the days in that week is not valid.',
    already_assigned: 'That exercise is already assigned to this client.',
    last_admin:
      'This is the practice’s only admin account, so it cannot be deleted. Create another admin account first.',
    unsupported_media: 'That file cannot be used. Upload an MP4 video of up to 150 MB.',
    upload_not_found: 'The upload did not finish. Please try again.',
    media_not_configured: 'Video uploads are not set up on the server yet.',
    validation_failed: 'Please check the details and try again.',
    forbidden: 'You do not have access to that.',
    not_found: 'We could not find that.',
    network_error: 'Cannot reach the server. Check your connection and try again.',
    internal_error: 'Something went wrong at our end. Please try again.',
  } as Record<string, string>,

  appErrors: {
    logWindow: 'That day is outside the window for logging a session.',
    changeWindow: 'That day is outside the window for changing a session.',
    accountDeleted: 'Your account and everything in it have been deleted.',
  },

  wake: {
    notice: 'Starting up — the first load after a break can take up to a minute.',
  },

  pain: {
    none: 'No pain at all',
    barely: 'Barely noticeable',
    mild: 'Mild — easy to work around',
    moderate: 'Moderate — hard to ignore',
    strong: 'Strong — limiting what you do',
    severe: 'Severe — everything is difficult',
    /** The separator between a pain level's name and its description, as above. */
    detailSeparator: ' —',
    scaleNone: '0 · None',
    scaleSevere: '10 · Severe',
    outOfTen: (score: number) => `${score} out of 10`,
  },

  chart: {
    empty: 'Your pain trend appears here once you have logged a check-in.',
    point: (date: string, score: number) => `${date}, pain ${score} out of 10`,
  },

  login: {
    welcome: 'Welcome back',
    subtitle: 'Sign in with the details your coach set up for you.',
    email: 'EMAIL',
    password: 'PASSWORD',
    forgot: 'Forgot password?',
    logIn: 'Log In',
    note: 'Access is provisioned by your coach — there is no public sign-up.',
    noteReset: ' Forgotten your password? Your coach can reset it for you.',
    demoTitle: 'DEMO ACCOUNTS · DEV ONLY',
    demoFill: (role: string) => `Fill in the ${role} demo account`,
  },

  home: {
    welcomeBack: 'Welcome back',
    greetingFallback: 'there',
    writtenBy: (name: string) => `Written by ${name}`,
    trainingPlan: 'Your Training Plan',
    loadFailed: 'Could not load your week',
    notSetTitle: 'Your week is not set yet',
    notSetNote: 'Your physio writes your training week. Once they have, it appears here day by day.',
    restTitle: "Today's Rest Day",
    restNote: 'Recovery is part of the plan.',
    todaysWorkout: "Today's Workout",
    daySession: (day: string) => `${day} Session`,
    today: 'Today',
    missedTitle: (day: string) => `Trained on ${day}?`,
    missedNote: 'It is not logged yet. You can still record it.',
    logIt: 'Log it',
    painLogged: (score: number) => `Pain logged at ${score}/10. Tap to update.`,
  },

  weekStrip: {
    title: 'This Week',
    dayA11y: (day: string, date: number, contents: string) => `${day} ${date}, ${contents}`,
    rest: 'Rest',
    editSchedule: 'Edit Schedule',
  },

  workoutComplete: {
    title: 'Workout Complete',
    message: 'Rooting for you!',
  },

  checkInRow: {
    completed: 'Check In Completed',
    daily: 'Daily Check In',
    completedNote: 'Tracking is key for recovery.',
    note: 'Log how you feel today.',
  },

  sessionSummary: {
    start: 'Start Session',
    exercises: 'Exercises',
    notes: 'Notes',
    duration: 'Duration',
    minutes: (minutes: number) => `${minutes}m`,
  },

  session: {
    nothingToday: 'Nothing scheduled today',
    restDay: 'Rest day',
    restNote: 'Rest is part of the plan. Your next session is waiting on the week.',
    inProgress: 'Session in progress',
    todaysSession: "Today's Session",
    title: (day: string) => `${day} Session`,
    completedNote: 'You completed this session.',
    futureNote: 'This is the plan for that day. You can log it when it comes around.',
    tooOldNote: (days: number) => `Sessions can be logged up to ${days} days back. That day is further than that.`,
    progress: (done: number, total: number) => `${done} of ${total} exercises done`,
    notLogged: ' · not logged yet',
    undo: 'Undo — Mark as Not Done',
    finish: 'Finish Session',
    finishEarly: 'Finish Early',
    guided: 'Guided',
    logOnly: 'Log only',
    guidedNote: 'Work through the list and tick each exercise off as you go.',
    logTodayNote: 'Already trained? Mark the whole session done in one tap.',
    logPastNote: (day: string) => `Did this on ${day} but forgot to log it? Mark it done now.`,
    startWorkout: 'Start Workout',
    logComplete: 'Log as Complete',
    logDayComplete: (day: string) => `Log ${day} as Complete`,
  },

  exerciseRow: {
    guide: 'Guide',
    guideA11y: (name: string) => `${name} guide`,
  },

  exerciseGuide: {
    notFound: 'Exercise not found',
    prerequisites: 'Prerequisites',
    method: 'Method',
    instructions: 'INSTRUCTIONS',
    purpose: 'PURPOSE',
  },

  video: {
    play: 'Play demonstration',
    comingSoonA11y: 'Demonstration coming soon',
    watch: 'Watch the demonstration',
    comingSoon: 'Demonstration video coming soon',
  },

  checkIn: {
    title: 'Daily Check In',
    painQuestion: 'How is your pain today?',
    painNote: 'Rate it from 0 to 10, however it felt on average across the day.',
    pick: 'Pick a number below',
    whereQuestion: 'Where did you feel it?',
    whereNote: 'Be as specific as you can — the exact spot matters more than the words.',
    wherePlaceholder: 'e.g. lower back, left side, worse when sitting',
    update: 'Update Check In',
    save: 'Save Check In',
    soFar: 'Your pain so far',
  },

  progress: {
    title: 'Progress',
    loadFailed: 'Could not load your progress',
    emptyTitle: 'Nothing logged yet',
    emptyNote: 'Your pain trend is built from daily check-ins. Log today and the graph starts here.',
    dailyCheckIn: 'Daily Check In',
    scale: 'Scored 0–10 each day · lower is better',
    tapPoint: 'Tap any point to see that day.',
    latest: 'Latest',
    sessions: 'Sessions',
    down: (delta: string) => `Down ${delta} points on the week before.`,
    up: (delta: string) => `Up ${delta} points on the week before.`,
    checkInToday: 'Check In For Today',
  },

  forYou: {
    title: 'For You',
    loadFailed: 'Could not load your prescriptions',
    emptyTitle: 'Nothing extra yet',
    emptyNote: 'When your physio prescribes something specific to you, it shows up here alongside your week.',
    intro: 'Prescribed for you specifically.',
  },

  assignedCard: {
    remove: (name: string) => `Remove ${name}`,
    guide: 'View Guide',
    guideA11y: (name: string) => `${name} guide`,
  },

  learn: {
    title: 'Learn',
    introTitle: 'Understand the problem',
    introNote:
      'The training rebuilds your back. This is where you learn why it works — which is what keeps people going in month four.',
    mini: 'Mini Lessons',
    miniCaption: 'One idea, under half a minute. Start here.',
    longform: 'The Long Answers',
    longformCaption: 'Sit down with these when you have the time.',
    body: 'Learn About The Body',
    bodyCaption: (program: string) => `Beyond the ${program} program.`,
    footnote: 'New lessons are added as your physio records them.',
  },

  lesson: {
    notFound: 'Lesson not found',
    mini: 'MINI LESSON',
    longform: 'LONGFORM',
    filming: 'The video for this lesson is being filmed. The write-up above is the whole idea in the meantime.',
  },

  settings: {
    title: 'Your Settings',
    yourAccount: 'Your account',
    practice: 'Practice',
    signedInAs: (role: string) => `Signed in as ${role}.`,
    adminFallback: 'admin',
    clients: 'Clients',
    clientsSub: 'Progress, check-ins and prescriptions',
    createClient: 'Create Client Account',
    createClientSub: 'Provision access for a new member',
    library: 'Exercise Library',
    librarySub: 'Add exercises and upload their videos',
    freePage: 'Free Page',
    freePageSub: 'What visitors see without an account',
    membership: 'Your Membership',
    myAccount: 'My Account',
    myAccountSub: 'Email, phone, age, height and weight',
    myAccountAdminSub: 'Your name, phone and password',
    manageMembership: 'Manage Membership',
    membershipActive: 'Change duration or cancel',
    membershipCancelled: 'Cancelled — resume any time',
    yourWeek: 'Your Week',
    writtenBy: (name: string) => `Written by ${name}`,
    yourPhysio: 'your physio',
    notWritten: 'Your physio has not written it yet',
    appearance: 'Appearance',
    theme: 'Theme',
    themeNote: 'Choose how the app looks.',
    dark: 'Dark',
    light: 'Light',
    support: 'Support',
    supportFootnote: (email: string) => `We answer every mail at ${email}.`,
    help: 'Help & Support',
    follow: 'Follow 100mph : Go',
    logout: 'Logout',
    deleteAccount: 'Delete Account',
    deleteAccountSub: 'Permanently remove your account and data',
  },

  account: {
    title: 'My Account',
    adminSub: 'Your admin details',
    memberSub: 'Your member details',
    adminSince: (date: string) => `Admin since ${date}`,
    role: 'Role',
    membership: 'Membership',
    cancelledSuffix: ' · Cancelled',
    yourDetails: 'Your Details',
    edit: 'Edit',
    editDetails: 'Edit Details',
    addDetails: 'Add Your Details',
    security: 'Security',
    changePassword: 'Change Password',
    note: 'Need your email changed? Drop us a line from Help & Support and we will sort it out.',
  },

  editProfile: {
    title: 'Your Details',
    subtitle: 'How your physio reaches you, and the numbers that help them load you correctly.',
    adminSubtitle: 'Your clients see this name on what you prescribe for them.',
    fullName: 'FULL NAME',
    email: 'EMAIL',
    emailHint: 'This is the email they sign in with. If you change it, let them know.',
    phone: 'PHONE',
    dob: 'DATE OF BIRTH',
    dobPlaceholder: 'DD/MM/YYYY',
    ageHint: (age: number | null) => `That makes you ${age}.`,
    clientAgeHint: (age: number | null) => `That makes them ${age}.`,
    height: 'HEIGHT (CM)',
    weight: 'WEIGHT (KG)',
    badName: 'Name should be at least 2 characters.',
    badEmail: 'Enter a valid email address.',
    badPhone: 'Phone number should be 7 to 15 digits, with an optional + and country code.',
    badDob: 'Date of birth should look like 14/03/1995.',
    futureDob: 'Date of birth has to be in the past.',
    badHeight: 'Height should be a whole number of centimetres, between 50 and 272.',
    badWeight: 'Weight should be in kilograms, between 2 and 500.',
    save: 'Save Details',
    footnote: 'Only you and your physio can see these.',
  },

  adminEdit: {
    title: (firstName: string) => `Edit ${firstName}’s Details`,
    fallbackTitle: 'Edit Details',
    subtitle: 'Correct anything that was entered wrong, or fill in what is missing.',
    footnote: 'They see these changes in their app straight away, and stay signed in.',
  },

  changePassword: {
    doneTitle: 'Password Changed',
    doneNote:
      'Your new password is set. Any other phone or browser you were signed in on has been signed out — use the new password there.',
    done: 'Done',
    title: 'Change Password',
    subtitle: 'Swap the one your coach gave you for one only you know.',
    current: 'CURRENT PASSWORD',
    next: 'NEW PASSWORD',
    confirm: 'CONFIRM NEW PASSWORD',
    tooShort: (min: number) => `The new password needs at least ${min} characters.`,
    same: 'The new password has to be different.',
    mismatch: 'The two new passwords do not match.',
    submit: 'Change Password',
    footnote: 'Forgotten your current one? Your coach can set a new one for you.',
  },

  /**
   * The privacy policy, the public "how to delete your account" page and the
   * medical disclaimer. The app stores read these pages, so keep them true to
   * what the app and the API actually do — a new kind of data collected means
   * a line here, in hi.ts, and in the Play Console data safety form.
   */
  legal: {
    section: 'Legal',
    privacyTitle: 'Privacy Policy',
    privacySub: 'What we collect and how it is used',
    deletionTitle: 'Delete Your Account',
    deletionRowSub: 'How to remove your account and data',
    disclaimerTitle: 'Medical disclaimer',
    disclaimer:
      '100mph : Go shows the exercise plan your physio wrote for you. It is not a medical device and ' +
      'does not diagnose or treat any condition. It does not replace advice from a qualified ' +
      'professional. Stop and contact your physio or doctor if an exercise causes sharp or unusual ' +
      'pain, and call your local emergency number in an emergency.',
    loginAgree: 'By signing in you agree to our',
    effective: 'Effective 16 November 2026',
    privacyIntro:
      '100mph : Go is run by 100mph, a physiotherapy and performance practice in India ("we", "us"). ' +
      'This policy explains what the app and its website collect about you, why, and the choices you have.',
    privacy: (email: string) => [
      {
        heading: 'What we collect',
        body: [
          'Account details: your name, email address and phone number, entered by the practice when it opens your account.',
          'Profile details you may add: date of birth, height and weight.',
          'Health and training records: your daily check-ins (pain score, where it hurts, your notes), the sessions and exercises you complete, your weekly plan and your progress.',
          'Security records: sign-in attempts with the email used and the network (IP) address, and the sign-in tokens that keep you logged in.',
          'On your device only: your language and theme choice, and your sign-in tokens in the device\'s secure storage.',
        ],
      },
      {
        heading: 'What we do not collect',
        body: [
          'No location, contacts, photos, camera, microphone or advertising ID.',
          'No advertising and no third-party analytics or tracking.',
          'No payment details.',
        ],
      },
      {
        heading: 'Why we use it',
        body: [
          'To sign you in and keep your account secure.',
          'To show you your plan and let your physio see how you are doing, so they can adjust your rehab.',
          'To answer you when you write to us.',
          'We use your data on the basis of your consent, given when you ask the practice to open an account and use the app.',
        ],
      },
      {
        heading: 'Who can see it',
        body: [
          'You, and the 100mph staff who look after your rehab.',
          'The companies that host the app for us (cloud servers, database and video delivery). They process the data on our instructions and their servers may be outside India.',
          'We do not sell your data or share it for advertising. We may disclose it if the law requires us to.',
        ],
      },
      {
        heading: 'How it is protected',
        body: [
          'Everything travels over an encrypted (HTTPS) connection.',
          'Passwords are stored as a one-way hash, never as plain text.',
          'Only your physio and practice staff accounts can open client records.',
        ],
      },
      {
        heading: 'How long we keep it',
        body: [
          'For as long as your account exists.',
          'When your account is deleted, your profile, plan, sessions, check-ins, pain scores, notes and progress are removed from our database straight away. Security records of sign-in attempts may be kept for a short time to protect against misuse.',
        ],
      },
      {
        heading: 'Your choices and rights',
        body: [
          'See and correct your details in Settings → My Account.',
          'Delete your account and data at any time in Settings → Delete Account, or by writing to us.',
          `Ask for a copy of your data, withdraw your consent, or raise a complaint by writing to ${email}. We reply within 30 days.`,
          'If you are in India you also have the rights given by the Digital Personal Data Protection Act, 2023, including the right to complain to the Data Protection Board.',
        ],
      },
      {
        heading: 'Children',
        body: [
          'There is no public sign-up: every account is opened by the practice. For anyone under 18, we open an account only with the consent of a parent or guardian, who can ask us to see or delete the child\'s data at any time.',
        ],
      },
      {
        heading: 'Changes',
        body: ['If this policy changes we will update this page and its date. Significant changes will be announced in the app.'],
      },
      {
        heading: 'Contact',
        body: [`100mph — ${email}`],
      },
    ],
    deletionIntro:
      'You can delete your 100mph : Go account, and everything recorded about you, at any time. It is permanent.',
    deletionSteps: (email: string) => [
      {
        heading: 'In the app or on the website',
        body: [
          '1. Sign in.',
          '2. Open Settings.',
          '3. Tap Delete Account at the bottom.',
          '4. Enter your password and confirm.',
        ],
      },
      {
        heading: 'Without signing in',
        body: [
          `Email ${email} from the address on your account with the subject "Delete my account". We delete it within 7 days and confirm by reply.`,
        ],
      },
      {
        heading: 'What is deleted',
        body: [
          'Your name, email, phone, date of birth, height and weight.',
          'Your weekly plan and assigned exercises.',
          'Every session, check-in, pain score, note and progress record.',
          'Your sign-in on every device.',
        ],
      },
      {
        heading: 'What is kept',
        body: [
          'Nothing that identifies your health or training. Security records of sign-in attempts may be kept for a short time to protect against misuse.',
        ],
      },
    ],
    emailUs: 'Email us',
    readPrivacy: 'Read the Privacy Policy',
  },

  deleteAccount: {
    memberLoses: [
      'Your weekly plan and the extra exercises from your physio',
      'Every session you have logged',
      'Your check-ins, pain scores and notes',
      'Your progress, and your name, email and phone',
    ],
    adminLoses: ['Your admin account, name, email and phone', 'Your sign-in on every device'],
    wrongPassword: 'That password is not right.',
    title: 'Delete Account',
    subtitle: 'This is permanent and cannot be undone.',
    whatIsDeleted: 'What is deleted',
    adminNote: 'Clients, their plans and the exercise library stay with the practice.',
    memberNote:
      'Your physio will no longer see you in their client list. To train again later, they can open a new account for you.',
    password: 'YOUR PASSWORD',
    confirm: 'Delete My Account',
    keep: 'Keep My Account',
  },

  membership: {
    title: 'Manage Membership',
    subtitle: 'Change how long you are signed up for, or cancel.',
    currentPlan: 'Current Plan',
    active: 'Active',
    cancelled: 'Cancelled',
    renewsOn: (date: string) => `Renews on ${date}`,
    endsOn: (date: string) => `Access ends on ${date}`,
    changeDuration: 'Change Duration',
    changeNote: 'Switching starts a fresh term from today.',
    current: '· current',
    switchTo: (plan: string) => `Switch to ${plan}`,
    switchPlan: 'Switch Plan',
    cancelTitle: 'Cancel Membership',
    cancelledTitle: 'Membership Cancelled',
    keepAccess: (date: string) =>
      `You keep full access until ${date}. Your schedule and progress stay saved if you come back.`,
    confirmCancel: (plan: string) => `Cancel your ${plan.toLowerCase()} membership?`,
    yesCancel: 'Yes, Cancel Membership',
    keepMembership: 'Keep My Membership',
    cancel: 'Cancel Membership',
    willNotRenew: (date: string) => `Your membership will not renew. Resume any time before ${date} and nothing is lost.`,
    resume: 'Resume Membership',
  },

  clients: {
    title: 'Clients',
    summary: (total: number, attention: number, unplanned: number) =>
      `${total} on the books · ${attention} need a nudge` + (unplanned > 0 ? ` · ${unplanned} without a week` : ''),
    create: 'Create Client Account',
    search: 'Search by name or email',
    all: 'All',
    attention: 'Needs attention',
    noWeek: 'No week',
    loadFailed: 'Could not load the roster',
    noMatch: 'No clients match',
    allCheckedIn: 'Everyone has checked in recently. Good week.',
    allPlanned: 'Every client has a week written.',
    tryDifferent: 'Try a different search, or create the account.',
  },

  clientRow: {
    noActivity: 'No activity yet',
    checkedInToday: 'Checked in today',
    activeToday: 'Active today',
    daysSince: (days: number) => `${days}d since last activity`,
    sessionsThisWeek: (count: number) => `${count} session${plural(count, '', 's')} this week`,
    onPlan: (percent: number) => ` · ${percent}% on plan`,
    noWeek: 'No week written yet',
    pain: 'PAIN',
  },

  practice: {
    kicker: 'Your Practice · Today',
    loadFailed: 'Could not load the roster',
    caughtUp: 'All caught up',
    needNudge: (count: number) => `${count} need a nudge`,
    activeClients: 'Active clients',
    checkedInToday: 'Checked in today',
    trainedThisWeek: 'Trained this week',
    noWeekYet: 'No week yet',
    openClients: 'Open Clients',
    createClient: 'Create Client Account',
    worthACall: 'Worth a call',
    worthACallNote: 'Quiet for a week, under 60% on plan, or reporting pain of 7 or more.',
    painAt: (score: number) => `Pain at ${score}/10`,
    neverCheckedIn: 'Never checked in',
    quietFor: (days: number) => `Quiet for ${days} day${plural(days, '', 's')}`,
    onPlan: (percent: number) => ` · ${percent}% on plan`,
    open: 'Open',
    waiting: 'Waiting for a week',
    waitingNote: 'Accounts created but nothing to train on yet.',
    writeWeek: 'Write week',
  },

  adminClient: {
    notFound: 'Client not found',
    focus: (program: string) => `Focus: ${program}`,
    member: 'Member',
    snapshot: 'Snapshot',
    latestPain: 'Latest pain',
    sessionsPerWeek: 'Sessions / wk',
    down: (delta: string) => `Down ${delta} on the week before.`,
    up: (delta: string) => `Up ${delta} on the week before.`,
    invited: (date: string) =>
      `Account created on ${date}. They have not signed in yet, so there is nothing to track.`,
    neverCheckedIn: 'Signed in but has never checked in. Worth a call.',
    quiet: (days: number) => `No check-in for ${days} days. Worth a nudge.`,
    trainingWeek: 'Training Week',
    editWeek: 'Edit week',
    writeWeek: 'Write week',
    prescribed: 'Prescribed Exercises',
    assign: 'Assign',
    nothingPrescribed: 'Nothing prescribed beyond the week yet.',
    noCheckIns: 'No check-ins in the last 30 days.',
    recentSessions: 'Recent Sessions',
    noSessions: 'No sessions logged in the last 30 days.',
    guided: 'Guided',
    logged: 'Logged',
    ofExercises: (done: number, total: number) => ` · ${done} of ${total} exercises`,
    staff: 'Staff',
    account: 'Account',
    editDetails: 'Edit details',
    focusArea: 'Focus area',
    resetDone: (name: string) =>
      `New password set. Tell ${name} what it is — they have been signed out everywhere and can change it from My Account once they are back in.`,
    tempPassword: 'NEW TEMPORARY PASSWORD',
    tempPlaceholder: 'At least 8 characters',
    resetNote: 'Their current password stops working and every device they are signed in on is signed out.',
    cancel: 'Cancel',
    setPassword: 'Set Password',
    resetPassword: 'Reset Password',
    reactivate: 'Reactivate Account',
    keepActive: 'Keep Active',
    suspendName: (firstName: string) => `Suspend ${firstName}`,
    suspend: 'Suspend Account',
    deleteTitle: (name: string) => `Delete ${name}’s account?`,
    deleteNote:
      'This permanently removes their plan, logged sessions, check-ins and pain history, and they can no longer sign in. It cannot be undone — suspend instead if they might come back.',
    keepAccount: 'Keep Account',
    deleteForGood: 'Delete for Good',
    deleteAccount: 'Delete Account',
  },

  createUser: {
    roles: {
      member: { label: 'Member', hint: 'A patient. Trains on the week you write for them.' },
      admin: { label: 'Admin', hint: 'Staff. Manages clients, weeks and accounts.' },
    },
    created: 'Account created',
    createdNote:
      'They can sign in with the email and password you set. The account is marked Invited until they log in for the first time.',
    planFailed: (error: string) =>
      `The account exists, but the week did not save: ${error} Open the client and write it from there.`,
    noWeek: 'No week was written. You can add one from their page whenever you are ready.',
    weekSaved: (count: number) => `Their week is saved: ${count} training day${plural(count, '', 's')}.`,
    openClientWrite: 'Open Client & Write Week',
    openClient: 'Open Client',
    another: 'Create Another',
    back: 'Back to Clients',
    weekTitle: (firstName: string) => `${firstName}'s Week`,
    step2: 'Step 2 of 2 · What they do on each day.',
    createWithoutWeek: 'Create Account Without a Week',
    createAndSave: 'Create Account & Save Week',
    laterNote: 'You can write the week later from their page.',
    title: 'Create Client Account',
    step1: 'Step 1 of 2 · Who they are.',
    adminSub: 'Access is provisioned here — there is no public sign-up.',
    fullName: 'FULL NAME',
    email: 'EMAIL',
    phone: 'PHONE (OPTIONAL)',
    tempPassword: 'TEMPORARY PASSWORD',
    passwordPlaceholder: (min: number) => `At least ${min} characters`,
    role: 'Role',
    focusArea: 'Focus area',
    focusNote:
      'Optional. Picks which lessons they see under Learn. What they train on is the week you write next.',
    next: 'Next: Their Week',
    create: 'Create Account',
    footnote: 'The client should change this password after their first sign-in.',
  },

  assign: {
    partial: (created: number, names: string, error: string) =>
      `${created} assigned. Could not assign ${names}: ${error}`,
    failed: (names: string, error: string) => `Could not assign ${names}: ${error}`,
    notFound: 'Client not found',
    title: 'Assign Exercises',
    subtitle: (name: string) => `For ${name}, on top of their week.`,
    choose: 'Choose exercises',
    empty: 'Pick one or several from the catalogue. Each gets its own prescription below.',
    remove: (name: string) => `Remove ${name}`,
    prescriptionPlaceholder: 'Prescription, e.g. 2 x 90s holds · Both sides · Every evening',
    note: 'NOTE TO CLIENT (OPTIONAL)',
    notePlaceholder: 'Why you have added these, and anything to watch for. Shown with every exercise above.',
    assign: 'Assign',
    assignCount: (count: number) => `Assign ${count} exercise${plural(count, '', 's')}`,
    needsPrescription: 'Every exercise needs a prescription before you can assign.',
    clientSees: 'The client sees these under For You, with your note.',
  },

  planScreen: {
    title: (firstName: string) => `${firstName}'s Week`,
    fallbackTitle: 'Training Week',
    subtitle: 'Pick a day, add exercises, say how much of each.',
    saveRest: 'Save as all rest days',
    saveWeek: (count: number) => `Save week · ${count} training day${plural(count, '', 's')}`,
    unsaved: 'Unsaved changes.',
    clientSees: 'This is what the client sees on their home screen.',
    goneExercises: (items: string, count: number) =>
      count === 1
        ? `${items} is no longer in the library. Remove it, then save.`
        : `${items} are no longer in the library. Remove them, then save.`,
    goneItem: (name: string, day: string) => `“${name}” on ${day}`,
  },

  weekOverview: {
    empty: 'No week written yet. Until it is, every day shows as rest.',
    dayA11y: (day: string, names: string) => `${day}: ${names || 'rest'}`,
    rest: 'Rest',
    removed: (name: string) => `${name} (removed)`,
    lastWrittenBy: (name: string) => `Last written by ${name}`,
  },

  weekEditor: {
    dayA11y: (day: string, contents: string) => `${day}, ${contents || 'rest'}`,
    noDays: 'No training days yet. Pick a day and add exercises.',
    makeRest: 'Make it a rest day',
    restDay: 'Rest day',
    restNote: (day: string) => `Add exercises or a note to make ${day} a training day, or start from a routine.`,
    restText: {
      label: 'WHAT THE CLIENT READS',
      note: 'Left blank, they see the usual rest-day text.',
      plain: 'Rest',
      activeRecovery: 'Active recovery',
      followUp: 'Follow-up',
      titlePlaceholder: 'Rest day',
      messagePlaceholder: 'Recovery is part of the plan.',
      titleA11y: 'Rest day title',
      messageA11y: 'Rest day message',
      activeRecoveryTitle: 'Active recovery day',
      activeRecoveryMessage:
        'Keep moving gently today: a 20–30 minute walk, easy stretching or some mobility work. Nothing hard.',
      followUpTitle: 'Follow-up day',
      followUpMessage:
        'Today is your follow-up day. Book your follow-up session with your physio so they can check your progress and plan your next step.',
    },
    unknown: 'Unknown exercise',
    goneNote: 'No longer in the library. Remove it to save the week.',
    moveUp: 'Move up',
    moveDown: 'Move down',
    remove: 'Remove',
    prescriptionPlaceholder: 'Prescription, e.g. 3 x 10 reps · Slow tempo',
    add: 'Add exercises',
    fromRoutine: 'From routine',
    copy: 'Copy to days',
    addTo: (day: string) => `Add to ${day}`,
    startFrom: (day: string) => `Start ${day} from`,
    routineNote: 'Replaces the exercises on the day. You can still add, remove and reorder afterwards.',
    routineMeta: (count: number, minutes: number) => `${count} exercises · about ${minutes} min`,
    copyTitle: (day: string) => `Copy ${day} to`,
    copyNote: 'A dot marks a day that already has something on it — copying replaces it.',
    chooseDays: 'Choose days',
    copyTo: (count: number) => `Copy to ${count} day${plural(count, '', 's')}`,
  },

  notes: {
    title: 'Notes',
    today: "Today's Notes",
    hint: 'Running, cycling and anything else without a video. One row each.',
    activity: 'Activity',
    duration: 'Duration',
    intensity: 'Intensity',
    note: 'Note',
    activityPlaceholder: 'Running',
    durationPlaceholder: '20 min',
    intensityPlaceholder: 'Easy pace',
    notePlaceholder: 'Optional',
    addRow: 'Add row',
    removeRow: (row: number) => `Remove row ${row}`,
    cellA11y: (column: string, row: number) => `${column}, row ${row}`,
    limit: (max: number) => `Up to ${max} rows a day.`,
  },

  picker: {
    title: 'Add exercises',
    confirm: (count: number) =>
      count === 0 ? 'Select exercises' : `Add ${count} exercise${plural(count, '', 's')}`,
    back: 'Back to the list',
    preview: 'Preview',
    selected: (count: number) => `${count} selected`,
    inCatalogue: (count: number) => `${count} in the catalogue`,
    shownOf: (shown: number, total: number) => `${shown} of ${total}`,
    search: 'Search by name, muscle group or category',
    all: 'All',
    nothingMatches: (query: string) => `Nothing matches “${query}”.`,
    nothingIn: (category: string, query: string) => `Nothing in ${category} matches “${query}”.`,
    searchAll: 'Search all categories',
    alreadyOnList: 'Already on the list',
    removeSelection: 'Remove from selection',
    selectThis: 'Select this exercise',
    previewA11y: (name: string) => `Preview ${name}`,
  },

  library: {
    status: {
      live: 'Live',
      needs_video: 'Needs video',
      hidden: 'Hidden',
    },
    rowA11y: (name: string, status: string) => `${name}, ${status}`,
    title: 'Exercise Library',
    subtitle: (live: number, needsVideo: number, hidden: number) =>
      `${live} live · ${needsVideo} need a video · ${hidden} hidden`,
    bundled:
      'This server does not have the exercise library yet, so these are the exercises built into the app. Adding and editing will work once the API is updated.',
    newExercise: 'New Exercise',
    search: 'Search by name, muscle group or category',
    all: 'All',
    loadFailed: 'Could not load the library',
    nothing: 'Nothing here',
    allHaveVideo: 'Every exercise has a video.',
    noneHidden: 'No exercises are hidden.',
    tryDifferent: 'Try a different search, or add the exercise.',
  },

  exerciseEditor: {
    planCopy: 'Already small — sent as it is',
    planCopyMuted: 'Already small — sent as it is, without the sound',
    planConvert: 'Will be converted to MP4 before it uploads',
    planResize: (height: number) => `Will be resized to ${height}p and compressed before it uploads`,
    planCompress: 'Will be compressed before it uploads',
    codecVideo: (codec: string) => `${codec} video`,
    unknownVideo: 'this kind of video',
    slowVideo: (format: string) =>
      `This browser cannot read ${format} directly, so converting it can take several minutes — keep this tab open. ` +
      'Chrome or Safari on a phone, Mac or Windows computer is usually much faster.',
    slowSound:
      'This browser cannot convert this clip’s sound itself, so keeping it can take a few minutes — keep this tab open. ' +
      'Turning the sound off, or Chrome or Safari on a phone, Mac or Windows computer, is quicker.',
    compressed: (from: string, to: string) => ` Compressed from ${from} to ${to}.`,
    silentClip: ' The clip has no sound, so it plays silent.',
    waitUnderMinute: 'less than a minute',
    waitMinute: 'about a minute',
    waitMinutes: (minutes: number) => `about ${minutes} minutes`,
    stageChecking: 'Checking the video…',
    stageLoading: (percent: number) => `Getting the converter ready… ${percent}%`,
    stageCompressing: (percent: number) => `Compressing… ${percent}%`,
    stageLeft: (wait: string) => ` · ${wait} left`,
    stageUploading: (percent: number) => `Uploading… ${percent}%`,
    stageSaving: 'Saving…',
    cancel: 'Cancel',
    needName: 'Give it a name.',
    needCategory: 'Pick at least one category.',
    chooseFirst: 'Choose a video first.',
    replaced: 'Video replaced. Clients see the new one from now on.',
    uploadedHidden: 'Video uploaded. The exercise is still hidden from the picker.',
    uploadedLive: 'Video uploaded — this exercise can now be added to weeks.',
    cancelledKept: 'Upload cancelled. The current video is unchanged.',
    cancelled: 'Upload cancelled.',
    failedKept: (error: string) => `${error} The current video is unchanged.`,
    removed: 'Video removed. This exercise is a draft until it has a new video.',
    soundOnNotice: 'Sound on — members hear this video.',
    mutedNotice: 'Muted — members watch this video without sound.',
    createdLive: 'Created. The video is live — this exercise can now be added to weeks.',
    createdDraft: 'Created as a draft.',
    createCancelled: 'Upload cancelled. Choose the video again to add it.',
    createRetry: (error: string) => `${error} Choose the video again to retry.`,
    createdNeedsVideo: 'Created as a draft. Add a video to make it available.',
    saved: 'Saved.',
    exercise: 'Exercise',
    notInLibrary: 'This exercise is not in the library.',
    newTitle: 'New Exercise',
    newSub: 'Write it up, add the video, and it is ready for any client’s week.',
    hiddenSub: 'Hidden from the picker',
    liveSub: 'Live — coaches can add it to weeks',
    draftSub: 'Draft — needs a video before it can be used',
    readOnly: 'This server does not have the exercise library yet, so exercises cannot be edited here.',
    video: 'Video',
    currentStays: 'CURRENT VIDEO — STAYS LIVE UNTIL THE NEW ONE IS UPLOADED',
    whatMembersSee: 'What members see',
    playWithSound: 'Play with sound',
    noSoundTrack: 'This video was uploaded without sound. To add it, replace the video and keep the sound on.',
    soundOnCaption: 'Members hear this video’s sound.',
    mutedCaption: 'Muted — members watch it without sound.',
    noVideo: 'No video yet. It cannot go on anyone’s week until it has one.',
    newVideo: 'NEW VIDEO',
    toUpload: 'VIDEO TO UPLOAD',
    uploadsOnCreate: ' · uploads when you create the exercise',
    keepSound: 'Keep the sound',
    clipNoSound: 'This clip has no sound.',
    keepSoundOn: 'Members hear it. You can mute it later without uploading again.',
    keepSoundOff: 'Removed from the video — members watch it without sound.',
    removeTitle: 'Remove this video?',
    removeNote:
      'Clients who have this exercise will see “video coming soon” until you add a new one, and it leaves the picker until then. The name and instructions stay as they are.',
    websiteOnly: 'To add, replace or remove a video, open this page on the website.',
    checking: 'Checking…',
    chooseDifferent: 'Choose a Different Video',
    chooseVideo: 'Choose Video',
    keepVideo: 'Keep Video',
    removeVideo: 'Remove Video',
    uploadReplace: 'Upload and Replace',
    uploadVideo: 'Upload Video',
    replaceVideo: 'Replace Video',
    uploadHelp: (minutes: number) =>
      `Any video from a phone or camera, up to ${minutes} minutes. It is resized to 720p and compressed before it uploads. The sound is removed unless you choose to keep it.`,
    details: 'Details',
    name: 'NAME',
    category: 'CATEGORIES · PICK ALL THAT FIT',
    focus: 'WHAT IT WORKS',
    sets: 'DEFAULT SETS',
    prerequisites: 'PREREQUISITES',
    instructions: 'INSTRUCTIONS',
    instructionsPlaceholder: 'How to set up and do it, step by step.',
    purpose: 'PURPOSE',
    purposePlaceholder: 'Why it is on the week — what it does for the member.',
    hide: 'Hide from the picker',
    hideNote: 'Coaches cannot add it to new weeks. Clients who already have it keep it.',
    createUpload: 'Create and Upload',
    create: 'Create Exercise',
    save: 'Save Changes',
  },

  /** What a visitor with no account sees. Its name and intro are the admin's own words. */
  freePage: {
    badge: 'FREE FOR EVERYONE',
    noLogin: 'Free for everyone — no login needed',
    backToApp: 'Back to App',
    loadFailed: 'Could not load this page',
    gone: 'This exercise is not on the free page any more.',
    contactTitle: 'Need rehab for something specific?',
    contactNote:
      'These exercises are for general fitness. For a plan written for your injury or your goal, get in touch with us.',
    contact: {
      form: 'Fill in the Form',
      whatsapp: 'Message on WhatsApp',
      instagram: 'Message on Instagram',
    },
    disclaimer:
      'General fitness exercises, not medical advice. If you have an injury or a health condition, ask a ' +
      'doctor or physio before you start. Stop if anything causes sharp or unusual pain.',
  },

  freePageEditor: {
    title: 'Free Page',
    subtitle: 'The exercises anyone can watch without an account.',
    olderApi: 'This server does not have the free page yet. It will work once the API is updated.',
    show: 'Show this page',
    showOn: 'The Log In screen has a button for it, with the name below.',
    showOff: 'Off — the Log In screen has no button for it.',
    name: 'PAGE NAME',
    namePlaceholder: 'Free Trial',
    intro: 'INTRO',
    introPlaceholder: 'A line or two on who these exercises are for.',
    exercises: (count: number) => `Exercises (${count})`,
    none: 'No exercises yet. Add the ones everyone should be able to watch.',
    notShown: 'Hidden or has no video — visitors do not see it',
    add: 'Add Exercises',
    moveUp: (name: string) => `Move ${name} up`,
    moveDown: (name: string) => `Move ${name} down`,
    remove: (name: string) => `Remove ${name}`,
    needName: 'Give the page a name before showing it.',
    needExercise: 'Add at least one exercise that has a video before showing it.',
    save: 'Save Changes',
    savedOn: 'Saved. The page is live.',
    savedOff: 'Saved. The page is off.',
    view: 'View the Page',
  },

  /** Raised by the video pipeline in src/exercises, shown on the editor. */
  uploads: {
    chooseFile: 'Choose a video file.',
    wouldNotPlay:
      'The converted video would not play back, so it was not uploaded. ' +
      'Try exporting it from your phone as an MP4 and upload that.',
    storageRefused: (status: number) => `Storage refused the upload (${status}). Please try again.`,
    storageUnreachable:
      'The upload could not reach storage. Check your connection and try again — if it keeps ' +
      "failing, the storage bucket's upload settings (CORS) need checking.",
    websiteOnly: 'Upload videos from the website.',
    tooBig: (mb: number, max: number) =>
      `Even compressed, this video is ${mb} MB — the limit is ${max} MB. ` +
      'Trim it to just the exercise and try again.',
    cancelled: 'Upload cancelled.',
    fileTooLarge: (gb: string) => `That file is ${gb} GB. Trim it to just the exercise and try again.`,
    noVideoTrack: 'That file has no video in it.',
    tooLong: (minutes: number, max: number) =>
      `That video is ${minutes} minutes long. Trim it to just the exercise — under ${max} minutes — and try again.`,
    converterDownload: 'The video converter could not be downloaded. Check your connection and try again.',
    cannotConvert: 'This video could not be converted. Try exporting it from your phone as an MP4 and upload that.',
    converterStopped: 'The video converter stopped unexpectedly. Please try again.',
  },
};

export type Strings = typeof en;
