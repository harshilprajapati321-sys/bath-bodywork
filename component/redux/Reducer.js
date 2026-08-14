// Get current user's email
const getCurrentUserEmail = () => {
  try {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      return userData.email || 'guest';
    }
    return 'guest';
  } catch (error) {
    return 'guest';
  }
};

// Load cart from localStorage (user-specific)
const loadCartFromLocalStorage = () => {
  try {
    const userEmail = getCurrentUserEmail();
    const cartKey = `cart_${userEmail}`;
    const savedCart = localStorage.getItem(cartKey);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
    return [];
  }
};

// Save cart to localStorage (user-specific)
const saveCartToLocalStorage = (cart) => {
  try {
    const userEmail = getCurrentUserEmail();
    const cartKey = `cart_${userEmail}`;
    localStorage.setItem(cartKey, JSON.stringify(cart));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

const initialState = loadCartFromLocalStorage();

export const myReducer = (state = initialState, action) => {
  let newState;

  // Reset cart when user changes
  if (action.type === "RESET_CART") {
    const freshCart = loadCartFromLocalStorage();
    return freshCart;
  }

  if (action.type === "ADD") {
    const existingIndex = state.findIndex(
      (item) => item.id === action.payload.id
    );

    if (existingIndex >= 0) {
      newState = [...state];
      newState[existingIndex].quantity += 1;
    } else {
      newState = [...state, { ...action.payload, quantity: 1 }];
    }
    saveCartToLocalStorage(newState);
    return newState;
  } 
  else if (action.type === "INC") {
    newState = [...state];
    newState[action.index].quantity += 1;
    saveCartToLocalStorage(newState);
    return newState;
  } 
  else if (action.type === "DEC") {
    newState = [...state];
    if (newState[action.index].quantity > 1) {
      newState[action.index].quantity -= 1;
    }
    saveCartToLocalStorage(newState);
    return newState;
  } 
  else if (action.type === "DELETE") {
    newState = [...state];
    newState.splice(action.index, 1);
    saveCartToLocalStorage(newState);
    return newState;
  }

  return state;
};
