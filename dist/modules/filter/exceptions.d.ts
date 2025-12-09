interface ExceptionItem {
    message: string;
}
interface ExceptionsList {
    [key: string]: ExceptionItem;
}
declare const exceptions: ExceptionsList;
export default exceptions;
