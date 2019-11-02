import React from 'react'
import './styles/Words.css'

const Words = ({onClick,word,index}) => (
	<div className="container-words" onClick={() => onClick(index)}> - {word}</div>
)
export default Words