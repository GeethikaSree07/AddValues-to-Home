import React, { createContext, useReducer, useEffect } from 'react';
import { v4 as uuid } from 'uuid';

const initialState = {
  properties: JSON.parse(localStorage.getItem('properties') || '[]'),
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
};

const PropertyContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_PROPERTY':
      const newProp = { id: uuid(), ...action.payload };
      return { ...state, properties: [newProp, ...state.properties] };
    case 'REMOVE_PROPERTY':
      return { ...state, properties: state.properties.filter(p => p.id !== action.payload) };
    case 'TOGGLE_FAV':
      const exists = state.favorites.includes(action.payload);
      return { ...state, favorites: exists ? state.favorites.filter(f => f !== action.payload) : [...state.favorites, action.payload] };
    case 'SET_PROPERTIES':
      return { ...state, properties: action.payload };
    default:
      return state;
  }
}

export function PropertyProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('properties', JSON.stringify(state.properties));
  }, [state.properties]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
  }, [state.favorites]);

  return (
    <PropertyContext.Provider value={{ state, dispatch }}>
      {children}
    </PropertyContext.Provider>
  );
}

export default PropertyContext;
