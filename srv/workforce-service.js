import cds from '@sap/cds';
import { hasValidLeaveDateRange } from './lib/leave-validation.js';

const { SELECT, UPDATE } = cds.ql;

export default class WorkforceService extends cds.ApplicationService {
  async init() {
    const { LeaveRequests } = this.entities;

    this.before('SAVE', 'LeaveRequests', (req) => {
      const { startDate, endDate } = req.data;

      if (!hasValidLeaveDateRange(startDate, endDate)) {
        req.error(400, 'End date must be on or after start date.', 'endDate');
      }
    });

    this.on('approveLeave', async (req) => {
      const { ID } = req.data;
      const leaveRequest = await SELECT.one.from(LeaveRequests).where({ ID });

      if (!leaveRequest) {
        return req.reject(404, 'Leave request not found.');
      }

      if (leaveRequest.status !== 'pending') {
        return req.reject(400, 'Only pending leave requests can be approved.');
      }

      await UPDATE(LeaveRequests).set({ status: 'approved' }).where({ ID });

      return SELECT.one.from(LeaveRequests).where({ ID });
    });

    return super.init();
  }
}
