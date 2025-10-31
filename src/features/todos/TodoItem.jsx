import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaCheck, FaTrash } from 'react-icons/fa';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <TodoItemContainer
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.2 }}
    >
      <Checkbox 
        onClick={() => onToggle(todo.id)}
        $completed={todo.completed}
      >
        {todo.completed && <FaCheck size={10} />}
      </Checkbox>
      <TodoText $completed={todo.completed}>
        {todo.text}
      </TodoText>
      <DeleteButton 
        onClick={(e) => {
          e.stopPropagation();
          onDelete(todo.id);
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaTrash size={14} />
      </DeleteButton>
    </TodoItemContainer>
  );
};

const TodoItemContainer = styled(motion.li)`
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-radius: 8px;
  margin-bottom: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

const Checkbox = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${props => props.$completed ? '#4CAF50' : '#e0e0e0'};
  border-radius: 50%;
  margin-right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.$completed ? '#4CAF50' : 'transparent'};
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  
  &:hover {
    border-color: #4CAF50;
  }
`;

const TodoText = styled.span`
  flex: 1;
  font-size: 16px;
  color: ${props => props.$completed ? '#9e9e9e' : '#333333'};
  text-decoration: ${props => props.$completed ? 'line-through' : 'none'};
  transition: all 0.2s ease;
`;

const DeleteButton = styled(motion.button)`
  background: none;
  border: none;
  color: #e57373;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background: #ffebee;
  }
`;

export default TodoItem;
