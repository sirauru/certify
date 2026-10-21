import supabase from "./supabase";

const CODE_PATTERN = /^[a-f0-9]{16}$/;

/*  
 * DOCU: Looks up a certificate by its public verify code.  
 * @param {string} code - 16-character verify code from the link  
 * @returns {Promise<{template_id: string, recipient_name: string, data: object, issued_at: string}|null>} - Certificate, or null when the code is malformed or unknown  
 * @throws {Error} - Supabase error  
 *  
 */
async function fetchCertificateByCode(code) {
    if (!CODE_PATTERN.test(code)) {
        return null;
    }

    const { data, error } = await supabase.rpc("get_certificate_by_code", { code });

    if (error) {
        throw error;
    }

    return data[0] || null;
}

/*  
 * DOCU: Reads the verify code of one of the signed-in user's saved certificates.  
 * @param {string} certificateId - Row id of the certificate  
 * @returns {Promise<string>} - 16-character verify code  
 * @throws {Error} - Supabase error  
 *  
 */
async function getVerifyCode(certificateId) {
    const { data, error } = await supabase
        .from("certificates")
        .select("verify_code")
        .eq("id", certificateId)
        .single();

    if (error) {
        throw error;
    }

    return data.verify_code;
}

export { fetchCertificateByCode, getVerifyCode };