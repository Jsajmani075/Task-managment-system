export class ApiHelper {
  static getPagination(pageNo = 1, Limit = 10) {
    pageNo = Math.max(1, Number(pageNo) || 1)
    Limit = Math.max(1, Number(Limit) || 10)
    return { pageNumber: pageNo, Limit, offset: (pageNo - 1) * Limit }
  }
}