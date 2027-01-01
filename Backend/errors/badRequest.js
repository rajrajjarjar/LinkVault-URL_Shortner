import CustomApiError from './customApiError.js';
import { StatusCodes } from 'http-status-codes';

class badRequest extends CustomApiError {
    constructor(message) {
        super(message);
        this.statusCode = StatusCodes.BAD_REQUEST
    }
}
export default badRequest;