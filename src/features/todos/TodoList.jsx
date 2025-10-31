import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectTodos, selectFilter, setFilter, clearCompleted } from './todosSlice';
import TodoItem from './TodoItem';
import styled from 'styled-components';
import { AnimatePresence } from 'framer-motion';

const TodoList = () => {
  const todos = useSelector(selectTodos);
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      dispatch({ type: 'todos/addTodo', payload: newTodo });
      setNewTodo('');
    }
  };

  const activeCount = todos.filter(todo => !todo.completed).length;
  const showClearCompleted = todos.some(todo => todo.completed);

  return (
    <Container>
      <Header>Todo App</Header>
      <Card>
        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="What needs to be done?"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
        </Form>
        
        <TodoListContainer>
          <AnimatePresence>
            {todos.length === 0 ? (
              <EmptyState>No todos yet. Add one above!</EmptyState>
            ) : (
              todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={(id) => dispatch({ type: 'todos/toggleTodo', payload: id })}
                  onDelete={(id) => dispatch({ type: 'todos/deleteTodo', payload: id })}
                />
              ))
            )}
          </AnimatePresence>
        </TodoListContainer>
        
        <Footer>
          <ItemsLeft>{activeCount} {activeCount === 1 ? 'item' : 'items'} left</ItemsLeft>
          <FilterButtons>
            <FilterButton 
              $active={filter === 'all'}
              onClick={() => dispatch(setFilter('all'))}
            >
              All
            </FilterButton>
            <FilterButton 
              $active={filter === 'active'}
              onClick={() => dispatch(setFilter('active'))}
            >
              Active
            </FilterButton>
            <FilterButton 
              $active={filter === 'completed'}
              onClick={() => dispatch(setFilter('completed'))}
            >
              Completed
            </FilterButton>
          </FilterButtons>
          {showClearCompleted && (
            <ClearButton onClick={() => dispatch(clearCompleted())}>
              Clear completed
            </ClearButton>
          )}
        </Footer>
      </Card>
    </Container>
  );
};

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const Header = styled.h1`
  color: #4a4a4a;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2.5rem;
  font-weight: 300;
  letter-spacing: -0.5px;
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Form = styled.form`
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  font-size: 1.1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s ease;
  
  &:focus {
    border-color: #4CAF50;
  }
  
  &::placeholder {
    color: #bdbdbd;
  }
`;

const TodoListContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 400px;
  overflow-y: auto;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 2rem;
  color: #9e9e9e;
  font-style: italic;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f9f9f9;
  border-top: 1px solid #f0f0f0;
  font-size: 0.85rem;
  color: #757575;
`;

const ItemsLeft = styled.span`
  flex: 1;
`;

const FilterButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const FilterButton = styled.button`
  background: none;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  color: ${props => props.$active ? '#4CAF50' : '#757575'};
  font-weight: ${props => props.$active ? '600' : '400'};
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }
`;

const ClearButton = styled.button`
  background: none;
  border: none;
  color: #757575;
  cursor: pointer;
  margin-left: auto;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    color: #e57373;
    background: rgba(0, 0, 0, 0.05);
  }
`;

export default TodoList;
