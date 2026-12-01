export const initialView = {
  query: "",
  page: 1,
  hideFinished: false,
};

export function viewReducer(view, action) {
  switch (action.type) {
    case "query_changed":
      return { ...view, query: action.query, page: 1 };

    case "page_changed":
      return { ...view, page: action.page };

    case "hide_finished_toggled":
      return { ...view, hideFinished: !view.hideFinished, page: 1 };

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
