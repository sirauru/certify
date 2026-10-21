import supabase from "./supabase";

const MAX_PROJECTS = 100;
const NAME_MAX = 120;

/*  
 * DOCU: Loads the first page of each project for the preview thumbnails.  
 * A failure is logged and returns no previews, so the list still shows.  
 * @param {string[]} projectIds - Project ids to load first pages for  
 * @returns {Promise<Map<string, object>>} - Project id to its first certificates row  
 *  
 */
async function loadFirstPages(projectIds) {
    if (projectIds.length === 0) {
        return new Map();
    }

    const { data, error } = await supabase
        .from("certificates")
        .select("id, project_id, template_id, verify_code, data")
        .in("project_id", projectIds)
        .eq("page_order", 0);

    if (error) {
        console.error(error);
        return new Map();
    }

    return new Map(data.map((row) => [row.project_id, row]));
}

/*  
 * DOCU: Lists the signed-in user's projects, newest first, with page counts and first-page previews.  
 * @returns {Promise<{id: string, name: string, updatedAt: string, pageCount: number, firstPage: object|null}[]>} - Projects  
 * @throws {Error} - Supabase error  
 *  
 */
async function listProjects() {
    const { data, error } = await supabase
        .from("projects")
        .select("id, name, updated_at, certificates(count)")
        .order("updated_at", { ascending: false })
        .limit(MAX_PROJECTS);

    if (error) {
        throw error;
    }

    const firstPages = await loadFirstPages(data.map((project) => project.id));

    return data.map((project) => ({
        id: project.id,
        name: project.name,
        updatedAt: project.updated_at,
        pageCount: project.certificates[0]?.count ?? 0,
        firstPage: firstPages.get(project.id) || null
    }));
}

/*  
 * DOCU: Renames a project.  
 * @param {string} id - Project id  
 * @param {string} name - New name, trimmed to 120 characters  
 * @throws {Error} - Supabase error  
 *  
 */
async function renameProject(id, name) {
    const { error } = await supabase.from("projects").update({ name: name.slice(0, NAME_MAX) }).eq("id", id);

    if (error) {
        throw error;
    }
}

/*  
 * DOCU: Deletes a project; its certificates are removed by the database cascade.  
 * @param {string} id - Project id  
 * @throws {Error} - Supabase error  
 *  
 */
async function deleteProject(id) {
    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
        throw error;
    }
}

/*  
 * DOCU: Copies a project and its pages under the name "Copy of ...". Removes the new project if copying the pages fails.  
 * @param {string} id - Project id to copy  
 * @param {string} name - Name of the original project  
 * @returns {Promise<string>} - Id of the new project  
 * @throws {Error} - Supabase error  
 *  
 */
async function duplicateProject(id, name) {
    const { data: rows, error: readError } = await supabase
        .from("certificates")
        .select("page_order, template_id, recipient_name, data")
        .eq("project_id", id)
        .order("page_order");

    if (readError) {
        throw readError;
    }

    const { data: created, error: createError } = await supabase
        .from("projects")
        .insert({ name: `Copy of ${name}`.slice(0, NAME_MAX) })
        .select("id")
        .single();

    if (createError) {
        throw createError;
    }

    if (rows.length === 0) {
        return created.id;
    }

    const { error: insertError } = await supabase
        .from("certificates")
        .insert(rows.map((row) => ({ ...row, project_id: created.id })));

    if (insertError) {
        await supabase.from("projects").delete().eq("id", created.id);
        throw insertError;
    }

    return created.id;
}

export { deleteProject, duplicateProject, listProjects, renameProject };