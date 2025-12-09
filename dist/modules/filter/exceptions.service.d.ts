interface APIException {
    errcode: string;
}
export default class ExceptionsService {
    logException(message: string, errcode: string): void;
    processCode(errcode: string, exception: Error & APIException): false | undefined;
}
export {};
