import templates from "./templates";

const MAX_SIGNERS = 3;

const initialFormData = {
    certificateType: templates[0].certificateType,
    heading: templates[0].heading,
    introText: "",
    recipientName: "",
    description: "",
    date: "",
    signers: [{ id: 1, name: "", role: "", signatureImage: "" }],
    primaryColor: "#334155",
    secondaryColor: "#86d9b4",
    logo: ""
};

export { MAX_SIGNERS };
export default initialFormData;