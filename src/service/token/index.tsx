
import {jwtDecode} from 'jwt-decode'

export const verificaTokenExpirado = (token?:string) => {
    if (token) {
        //tem token
        let decodeToken = jwtDecode(token)

        if(!decodeToken.exp || decodeToken.exp < new Date().getTime() / 1000){
            //token expirado
            return true
        }
        //token ok :3
        return false
    }
    //não tem token
    return true
}

export const validaPermissao = (
    permissaoToken: string | undefined,
    permissao: Array<string>
) => {

    if (permissaoToken) {

        if (typeof permissaoToken === 'string') {
            const temAlgumaPermissaoTIO =
                permissao.includes(permissaoToken)

            return temAlgumaPermissaoTIO
        }
    }
    return false
}
