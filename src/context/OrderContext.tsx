import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { MenuItem, Supplement, Drink } from '../data/builderData';

export interface CartMeal {
    id: string;
    item: MenuItem;
    supplements: Supplement[];
    isMenu: boolean;
    drink: Drink | null;
    totalPrice: number;
    quantity: number;
}

interface BuilderState {
    step: number;
    selectedCategory: string | null;
    selectedItem: MenuItem | null;
    selectedSupplements: Supplement[];
    isMenu: boolean;
    selectedDrink: Drink | null;
    editingMealId: string | null;
}

interface OrderState {
    builder: BuilderState;
    cart: CartMeal[];
    isCartOpen: boolean;
}

const LOCAL_STORAGE_KEY = 'urban_street_food_order';

type Action =
    | { type: 'SELECT_CATEGORY'; payload: string }
    | { type: 'SELECT_ITEM'; payload: MenuItem }
    | { type: 'TOGGLE_SUPPLEMENT'; payload: Supplement }
    | { type: 'SET_MENU_OPTION'; payload: boolean }
    | { type: 'SELECT_DRINK'; payload: Drink | null }
    | { type: 'ADD_TO_CART' }
    | { type: 'ADD_TO_CART_DIRECT'; payload: MenuItem }
    | { type: 'REMOVE_FROM_CART'; payload: string }
    | { type: 'UPDATE_QUANTITY'; payload: { id: string; delta: number } }
    | { type: 'EDIT_MEAL'; payload: string }
    | { type: 'CLEAR_BUILDER' }
    | { type: 'CLEAR_CART' }
    | { type: 'GO_TO_STEP'; payload: number }
    | { type: 'TOGGLE_CART' }
    | { type: 'BACK_STEP' };

const initialBuilder: BuilderState = {
    step: 0,
    selectedCategory: null,
    selectedItem: null,
    selectedSupplements: [],
    isMenu: false,
    selectedDrink: null,
    editingMealId: null,
};

const initialState: OrderState = {
    builder: { ...initialBuilder },
    cart: [],
    isCartOpen: false,
};

function initOrderState(initial: OrderState): OrderState {
    try {
        const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (localData) {
            const parsed = JSON.parse(localData);
            return {
                ...initial,
                cart: parsed.cart || [],
                builder: parsed.builder || initial.builder,
                isCartOpen: false // Force drawer to be closed on fresh reload
            };
        }
    } catch (e) {
        console.error('Failed to load order state from localStorage', e);
    }
    return initial;
}

function calculateMealTotal(item: MenuItem, supplements: Supplement[], isMenu: boolean, drink: Drink | null): number {
    let total = 0;
    if (isMenu && item.menuPrice) {
        total = item.menuPrice;
    } else {
        total = item.price ?? item.menuPrice ?? 0;
    }
    supplements.forEach(s => { total += s.price; });
    if (drink && !isMenu) {
        total += drink.price ?? 0;
    }
    return Math.round(total * 100) / 100;
}

function reducer(state: OrderState, action: Action): OrderState {
    switch (action.type) {
        case 'SELECT_CATEGORY':
            return {
                ...state,
                builder: { ...initialBuilder, step: 1, selectedCategory: action.payload },
            };

        case 'SELECT_ITEM':
            return {
                ...state,
                builder: { ...state.builder, step: 2, selectedItem: action.payload },
            };

        case 'TOGGLE_SUPPLEMENT': {
            const exists = state.builder.selectedSupplements.find(s => s.id === action.payload.id);
            const newSupplements = exists
                ? state.builder.selectedSupplements.filter(s => s.id !== action.payload.id)
                : [...state.builder.selectedSupplements, action.payload];
            return {
                ...state,
                builder: { ...state.builder, selectedSupplements: newSupplements },
            };
        }

        case 'SET_MENU_OPTION':
            return {
                ...state,
                builder: { ...state.builder, isMenu: action.payload },
            };

        case 'SELECT_DRINK':
            return {
                ...state,
                builder: { ...state.builder, selectedDrink: action.payload },
            };

        case 'GO_TO_STEP':
            return {
                ...state,
                builder: { ...state.builder, step: action.payload },
            };

        case 'BACK_STEP': {
            const newStep = Math.max(0, state.builder.step - 1);
            if (newStep === 0) {
                return { ...state, builder: { ...initialBuilder } };
            }
            if (newStep === 1) {
                return {
                    ...state,
                    builder: {
                        ...state.builder,
                        step: 1,
                        selectedItem: null,
                        selectedSupplements: [],
                        isMenu: false,
                        selectedDrink: null,
                    },
                };
            }
            return { ...state, builder: { ...state.builder, step: newStep } };
        }

        case 'ADD_TO_CART': {
            const { selectedItem, selectedSupplements, isMenu, selectedDrink, editingMealId } = state.builder;
            if (!selectedItem) return state;

            const totalPrice = calculateMealTotal(selectedItem, selectedSupplements, isMenu, selectedDrink);
            const meal: CartMeal = {
                id: editingMealId || `meal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                item: selectedItem,
                supplements: selectedSupplements,
                isMenu,
                drink: selectedDrink,
                totalPrice,
                quantity: 1,
            };

            let newCart: CartMeal[];
            if (editingMealId) {
                newCart = state.cart.map(m => m.id === editingMealId ? meal : m);
            } else {
                newCart = [...state.cart, meal];
            }

            return {
                ...state,
                cart: newCart,
                builder: { ...initialBuilder },
                isCartOpen: true,
            };
        }

        case 'ADD_TO_CART_DIRECT': {
            const item = action.payload;
            const price = item.price ?? item.menuPrice ?? 0;
            const meal: CartMeal = {
                id: `meal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                item,
                supplements: [],
                isMenu: false,
                drink: null,
                totalPrice: price,
                quantity: 1,
            };
            return {
                ...state,
                cart: [...state.cart, meal],
                isCartOpen: true,
            };
        }

        case 'REMOVE_FROM_CART':
            return {
                ...state,
                cart: state.cart.filter(m => m.id !== action.payload),
            };

        case 'UPDATE_QUANTITY': {
            const { id, delta } = action.payload;
            return {
                ...state,
                cart: state.cart
                    .map(m => m.id === id ? { ...m, quantity: Math.max(0, m.quantity + delta) } : m)
                    .filter(m => m.quantity > 0),
            };
        }

        case 'EDIT_MEAL': {
            const meal = state.cart.find(m => m.id === action.payload);
            if (!meal) return state;
            return {
                ...state,
                builder: {
                    step: 2,
                    selectedCategory: meal.item.category,
                    selectedItem: meal.item,
                    selectedSupplements: meal.supplements,
                    isMenu: meal.isMenu,
                    selectedDrink: meal.drink,
                    editingMealId: meal.id,
                },
                isCartOpen: false,
            };
        }

        case 'CLEAR_BUILDER':
            return { ...state, builder: { ...initialBuilder } };

        case 'CLEAR_CART':
            return { ...state, cart: [] };

        case 'TOGGLE_CART':
            return { ...state, isCartOpen: !state.isCartOpen };

        default:
            return state;
    }
}

const OrderContext = createContext<{
    state: OrderState;
    dispatch: React.Dispatch<Action>;
    cartTotal: number;
    cartCount: number;
    currentMealTotal: number;
} | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, initialState, initOrderState);

    useEffect(() => {
        try {
            const dataToSave = {
                cart: state.cart,
                builder: state.builder
            };
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));
        } catch (e) {
            console.error('Failed to save order state to localStorage', e);
        }
    }, [state]);

    const cartTotal = state.cart.reduce((sum, m) => sum + m.totalPrice * m.quantity, 0);
    const cartCount = state.cart.reduce((sum, m) => sum + m.quantity, 0);

    const currentMealTotal = state.builder.selectedItem
        ? calculateMealTotal(
            state.builder.selectedItem,
            state.builder.selectedSupplements,
            state.builder.isMenu,
            state.builder.selectedDrink
        )
        : 0;

    return (
        <OrderContext.Provider value={{ state, dispatch, cartTotal, cartCount, currentMealTotal }}>
            {children}
        </OrderContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrder() {
    const ctx = useContext(OrderContext);
    if (!ctx) throw new Error('useOrder must be used within OrderProvider');
    return ctx;
}
