const MAX_SIGNERS = 3;

const initialFormData = {
    certificateType: "Award",
    heading: "",
    recipientName: "",
    certificateTitle: "",
    description: "",
    date: "",
    signers: [{ id: 1, name: "", role: "", signatureImage: "" }],
    primaryColor: "#334155",
    secondaryColor: "#86d9b4",
    logo: ""
};

export { MAX_SIGNERS };
export default initialFormData;