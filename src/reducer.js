
const initState = {
    depenses: []
};

const depenseReducer = (state = initState, action) => {

    switch (action.type) {

        case "AJOUTER":
            return {
                ...state,
                depenses: [...state.depenses, action.payload]
            };

        case "SUPPRIMER":
            return {
                ...state,
                depenses: state.depenses.filter(
                    d => d.id !== action.payload
                )
            };

        case "MODIFIER":
            return {
                ...state,
                depenses: state.depenses.map(d =>
                    d.id === action.payload.id
                        ? action.payload
                        : d
                )
            };

        default:
            return state;
    }
};

export default depenseReducer;
