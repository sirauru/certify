const OPERATOR_NAME = "John Carlo Songcuan";
const CONTACT_EMAIL = "jcsngcn@gmail.com";
const GOVERNING_LAW = "the laws of the Republic of the Philippines";
const LEGAL_UPDATED = "October 23, 2026";

const SITE_NEEDS_SETUP = [OPERATOR_NAME, CONTACT_EMAIL, GOVERNING_LAW]
    .some(value => !value.trim() || /\[[^\]]+\]/.test(value));

export { CONTACT_EMAIL, GOVERNING_LAW, LEGAL_UPDATED, OPERATOR_NAME, SITE_NEEDS_SETUP };