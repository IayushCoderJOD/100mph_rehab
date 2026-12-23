/**
 * Every path the app calls, in one place.
 *
 * No route string is written anywhere else — a call site names an endpoint, it
 * does not spell one. That way the API surface can be read in full from this
 * file, and a change to a path is a change in exactly one place rather than a
 * search across screens.
 *
 * Paths are relative to the base URL in config.ts, which already carries `/v1`.
 */
export const endpoints = {
  health: '/health',

  auth: {
    /** POST — email + password sign-in. */
    password: '/auth/password',
    /** POST — exchange a refresh token for a rotated pair. */
    refresh: '/auth/refresh',
    /** POST — revoke one refresh token. */
    logout: '/auth/logout',
    /** POST — always 202, whether or not the address is a member. */
    forgotPassword: '/auth/password/forgot',
    /** POST — consume a reset grant and set a new password. */
    resetPassword: '/auth/password/reset',
  },

  me: {
    /** GET — the boot call. PATCH — profile fields. */
    root: '/me',
    /** PUT — the Edit Details form, saved whole. */
    profile: '/me/profile',
    /** PUT — set the program this member trains on. */
    program: '/me/program',
    /** PUT — change your own password; returns a fresh token pair. */
    password: '/me/password',
  },

  content: {
    /** GET — public; backs the program picker. */
    programs: '/programs',
    /** GET — everything needed to render one program, in one request. */
    programContent: (programId: string) => `/programs/${programId}/content`,
    /** GET — the published library: filmed and not hidden. */
    exercises: '/exercises',
    /** GET — one exercise, hidden ones too, for the guide screen. */
    exercise: (exerciseId: string) => `/exercises/${exerciseId}`,
    /** GET — the routines a coach can drop onto a day as a starting point. */
    routines: '/routines',
    /** GET — one lesson. */
    learn: (contentId: string) => `/learn/${contentId}`,
    /** GET — public; what a visitor sees without an account. */
    freePage: '/free-page',
  },

  plan: {
    /** GET — the signed-in member's week, as their physio wrote it. */
    root: '/plan',
  },

  sessions: {
    /** GET — history. POST — log a completed session. */
    root: '/sessions',
    /** GET — what a given day asks for. */
    plan: '/sessions/plan',
    /** GET — just the dates, for the week strip. */
    completedDates: '/sessions/completed-dates',
    /** DELETE — remove a logged session. */
    byId: (sessionId: string) => `/sessions/${sessionId}`,
  },

  checkIns: {
    /** GET — a range of days. */
    root: '/check-ins',
    /** GET — streaks, adherence and latest pain, all computed server-side. */
    summary: '/check-ins/summary',
    /** GET one day. PUT writes or revises it. */
    byDate: (date: string) => `/check-ins/${date}`,
  },

  progression: {
    /** GET — every ladder in the program. PUT — move yourself. */
    root: '/progression',
  },

  assignedExercises: {
    /** GET — what the coach has prescribed to me. */
    root: '/assigned-exercises',
  },

  admin: {
    /** POST — provision an account. GET — the raw user list. */
    users: '/admin/users',
    /** PATCH — active / invited / suspended. */
    /** DELETE — the account and all of its data. */
    user: (userId: string) => `/admin/users/${userId}`,
    userStatus: (userId: string) => `/admin/users/${userId}/status`,
    /** PUT — set a new temporary password; ends every session the account had. */
    userPassword: (userId: string) => `/admin/users/${userId}/password`,

    /** GET — the roster, with adherence and attention flags. */
    clients: '/admin/clients',
    /** GET — the whole picture of one client. */
    client: (userId: string) => `/admin/clients/${userId}`,
    /** GET the client's prescriptions. POST adds one. */
    clientAssignments: (userId: string) => `/admin/clients/${userId}/assigned-exercises`,
    /** DELETE — withdraw a prescription. */
    clientAssignment: (userId: string, assignmentId: string) =>
      `/admin/clients/${userId}/assigned-exercises/${assignmentId}`,
    /** GET the client's week. PUT replaces it whole. */
    clientPlan: (userId: string) => `/admin/clients/${userId}/plan`,
    /** PUT — a coach override of a client's progression. */
    clientProgression: (userId: string) => `/admin/clients/${userId}/progression`,

    /** GET — the whole library, drafts and hidden included. POST — a new movement. */
    exercises: '/admin/exercises',
    /** PATCH — edit, hide, or attach an uploaded video / poster. */
    exercise: (exerciseId: string) => `/admin/exercises/${exerciseId}`,
    /** POST — a one-time URL to PUT a video or poster to. */
    exerciseUploads: '/admin/exercises/uploads',

    /** GET the free page's settings. PUT saves them whole. */
    freePage: '/admin/free-page',
  },
} as const;
