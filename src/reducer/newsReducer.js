import { news } from '../data/data'

export function newsReducer(state, action) {
  switch (action.type) {
    case 'GET_DETAIL': {
      const newDetail = news.find(
        (item) => String(item.id) === action.payload
      )

      return {
        ...state,
        newDetail: newDetail ?? {},
      }
    }

    case 'CLEAR_DETAIL':
      return {
        ...state,
        newDetail: {},
      }

    case 'GET_NEWS': {
      const categories = action.payload
      const newsList = categories.length
        ? news.filter((item) => categories.includes(item.category))
        : news

      return {
        ...state,
        newsList,
      }
    }

    default:
      return state
  }
}