import styled from 'styled-components';

export const Container = styled.div`
   min-height: 100vh;
   display: flex;
   flex-direction: column;
   justify-content: center;
   align-items: center;
   background: #f5f5f5;
`;

export const Form = styled.form`
   background: #ffffff;
   padding: 30px;
   border-radius: 8px;
   width: 100%;
   max-width: 400px;
   box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
`;

export const InputField = styled.div`
   display: flex;
   flex-direction: column;
   margin-bottom: 15px;

   label
   {
      font-size: 14px;
      margin-bottom: 5px;
      color: #333;
   }

   input
   {
      padding: 10px;
      border-radius: 4px;
      border: 1px solid #ccc;
      font-size: 14px;

      &:focus
      {
         outline: none;
         border-color: #007bff;
      }
   }

   button.salvar
   {
      margin-top: 10px;
      padding: 12px;
      background: #007bff;
      border: none;
      border-radius: 4px;
      color: #fff;
      font-size: 15px;
      font-weight: bold;
      cursor: pointer;
      transition: background 0.3s;

      &:hover {
         background: #0056b3;
      }
   }
`;