import styles from "./login.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUsuario } from "@/pages/api/authService";
import secureLocalStorage from "react-secure-storage";

const Login = () => {
    const router = useRouter();

    const [nif, setNif] = useState("");
    const [senha, setSenha] = useState("");

    async function fazerLogin(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const resposta = await loginUsuario({
                nif,
                senha
            });

            secureLocalStorage.setItem("Token", resposta.token);

            router.push("/coordenador/patrimonio");
        } catch (error: any) {
            alert(error.message);
        }
    }

    return (
        <main className={styles.login_page}>
            <section
                className={styles.login_banner}
                aria-label="Apresentação do sistema"
            >
                <img
                    src="../imgs/Imagem do login.png"
                    alt="Imagem de fundo relacionada à tecnologia"
                    className={styles.banner_image}
                />

                <div className={styles.banner_overlay}></div>

                <div className={styles.banner_content}>
                    <img
                        src="../imgs/Logo Senai.png"
                        alt="Logo do SENAI"
                        className={styles.senai_logo}
                    />

                    <h2>Gestão de patrimônios</h2>

                    <p className={styles.banner_content_text}>
                        Controle, organização e transparência do patrimônio com eficiência.
                    </p>
                </div>
            </section>

            <section
                className={styles.login_area}
                aria-label="Formulário de login"
            >
                <form className={styles.login_form} onSubmit={fazerLogin}>
                    <h1>Login</h1>

                    <div className={styles.form_group}>
                        <label htmlFor="nif">NIF:</label>

                        <input
                            type="text"
                            id="nif"
                            name="nif"
                            placeholder="Insira o seu NIF"
                            value={nif}
                            onChange={(event) => setNif(event.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.form_group}>
                        <label htmlFor="senha">Senha:</label>

                        <div className={styles.password_field}>
                            <input
                                id="senha"
                                name="senha"
                                placeholder="Insira a sua senha"
                                value={senha}
                                onChange={(event) => setSenha(event.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className={styles.show_password}
                                aria-label="Mostrar senha"
                            >
                                👁
                            </button>
                        </div>
                    </div>

                    <button type="submit" className={styles.login_button}>
                        Entrar
                    </button>
                </form>
            </section>
        </main>
    );
};

export default Login;