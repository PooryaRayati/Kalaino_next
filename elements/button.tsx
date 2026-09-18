import React, { useState } from 'react';
import styled from 'styled-components';

const Button = ({ text, pending }: { text: string; pending: boolean; }) => {
  function pending_call() {

  }


  return (
    <StyledWrapper>
      <button type='submit' className={`btn`} onClick={pending_call}>
        <span className={`${pending ? "hidden" : ""}`}>{text}</span>
        <svg className={`${pending ? "" : "hidden"}`} xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24">
          <rect width={2.8} height={12} x={1} y={6} fill="currentColor">
            <animate attributeName="y" begin="SVGKWB9Ob0W.begin+0.4s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="6;1;6"></animate>
            <animate attributeName="height" begin="SVGKWB9Ob0W.begin+0.4s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="12;22;12"></animate>
          </rect>
          <rect width={2.8} height={12} x={5.8} y={6} fill="currentColor">
            <animate attributeName="y" begin="SVGKWB9Ob0W.begin+0.2s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="6;1;6"></animate>
            <animate attributeName="height" begin="SVGKWB9Ob0W.begin+0.2s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="12;22;12"></animate>
          </rect>
          <rect width={2.8} height={12} x={10.6} y={6} fill="currentColor">
            <animate id="SVGKWB9Ob0W" attributeName="y" begin="0;SVGCkSt6baQ.end-0.1s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="6;1;6"></animate>
            <animate attributeName="height" begin="0;SVGCkSt6baQ.end-0.1s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="12;22;12"></animate>
          </rect>
          <rect width={2.8} height={12} x={15.4} y={6} fill="currentColor">
            <animate attributeName="y" begin="SVGKWB9Ob0W.begin+0.2s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="6;1;6"></animate>
            <animate attributeName="height" begin="SVGKWB9Ob0W.begin+0.2s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="12;22;12"></animate>
          </rect>
          <rect width={2.8} height={12} x={20.2} y={6} fill="currentColor">
            <animate id="SVGCkSt6baQ" attributeName="y" begin="SVGKWB9Ob0W.begin+0.4s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="6;1;6"></animate>
            <animate attributeName="height" begin="SVGKWB9Ob0W.begin+0.4s" calcMode="spline" dur="0.6s" keySplines=".14,.73,.34,1;.65,.26,.82,.45" values="12;22;12"></animate>
          </rect>
        </svg>
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .btn {
   display:flex;
   align-items:center;
   justify-content:center;
   background: #00e8c5;
   background: linear-gradient(90deg, rgba(0, 232, 197, 1) 0%, rgba(170, 63, 252, 1) 53%, rgba(255, 119, 0, 1) 100%);
   margin-top: 20px;
   width: 100%;
   height: 40px;
   font-size: 1.1em;
   cursor: pointer;
   background-color: #171717;
   color: #fff;
   border: none;
   border-radius: 5px;
   transition: all .4s;
  }

  .btn:hover {
   border-radius: 5px;
   transform: translateY(-10px);
   box-shadow: 0 7px 0 -2px #f85959,
    0 15px 0 -4px #39a2db,
    0 16px 10px -3px #39a2db;
  }

  .btn:active {
   transition: all 0.2s;
   transform: translateY(-5px);
   box-shadow: 0 2px 0 -2px #f85959,
    0 8px 0 -4px #39a2db,
    0 12px 10px -3px #39a2db;
  }`;

export default Button;
