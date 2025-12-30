import { Response } from 'express'

export function response200(res: Response, message: string, data: unknown = null) {
    return res.status(200).json({
        error: false,
        message,
        data,
    })
}

export function response400(res: Response, message: string, data: unknown = null) {
    return res.status(400).json({
        error: true,
        message,
        data,
    })
}

export function response404(res: Response, message: string, data: unknown = null) {
    return res.status(404).json({
        error: true,
        message,
        data,
    })
}

export function responseError(
    res: Response,
    status: number,
    message: string,
    data: unknown = null,
    errorFlag: boolean = true,
) {
    return res.status(status).json({
        error: errorFlag,
        message,
        data,
    })
}

export default response200

