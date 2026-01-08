import styled from 'styled-components';

export const Container = styled.div`
   display: flex;
   align-items: center;
   gap: 12px;
   background: #fff;
   padding: 14px 16px;
   border-radius: 10px;
   box-shadow: 0 2px 8px rgba(0,0,0,0.08);
   transition: transform 0.2s ease;

   img
   {
      width: 36px;
      height: 36px;
   }
`;

export const Details = styled.div`
   display: flex;
   flex-direction: column;
   gap: 4px;

   span { font-size: 14px; color: #444; }
   .number { font-weight: 600; }

   .date
   {
      font-size: 12px;
      color: #777;
   }

   .produto
   {
      font-size: 13px;
      color: #555;
   }

   .entrada
   {
      color: #1aaa55;
      font-weight: bold;
   }

   .saida
   {
      color: #e53935;
      font-weight: bold;
   }
`;