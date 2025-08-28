import React from 'react'
export const users = [
    {
        username: "esma",
        password: "1234"
    },
    {
        username: "sema",
        password: "1238"
    }
]

function Login() {
    //Fragment
    return (
        //burada ana bir div olmak zorunda bölünmüş divler içine yazılsa bile bunlar ortak bir div altında yazılmış olmalıdır.
        <div>
            <div>
                <p>Kullanıcı Adınız:</p>
                <input type='text' />
            </div>
            <div>
                <p>Şifreniz:</p>
                <input type='text' />
            </div>
            <button>Giriş Yap</button>




        </div>
    )
}

export default Login