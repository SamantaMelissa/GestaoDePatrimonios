import { api } from "./api";

export async function importarPatrimonioCsv(arquivo: File){
    try {
        const formData = new FormData();
        // "nome" : "banana"
        // "arquivoCsv" : "arquivo"
        formData.append("arquivoCsv", arquivo)

        await api.post("Patrimonio/importar-csv", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
    } catch (error: any) {
        throw new Error(error.response?.data);
    }
}