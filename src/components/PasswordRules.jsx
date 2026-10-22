import { Check, Circle } from "lucide-react";
import { getPasswordChecks } from "../lib/validators";

function PasswordRules({ id, password }) {
    const items = getPasswordChecks(password).map((check) => (
        <li key={check.id} className={check.met ? "rule rule--met" : "rule"}>
            {check.met ? <Check size={12} aria-hidden="true" /> : <Circle size={12} aria-hidden="true" />}
            <span>{check.label}</span>
            <span className="visually-hidden">{check.met ? " (done)" : " (not yet)"}</span>
        </li>
    ));

    return <ul id={id} className="password-rules" aria-label="Password requirements">{items}</ul>;
}

export default PasswordRules;