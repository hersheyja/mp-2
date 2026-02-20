import { useEffect, useState } from "react";
import CharactersList from "./components/CharactersList";
import type { Character } from "./interfaces/Character";
import styled from "styled-components";

const Page = styled.div`
    background: #121212;
    min-height: 100vh;
    color: white;
    padding: 30px;
    font-family: Arial, Helvetica, sans-serif;
`;

const Title = styled.h1`
    text-align: center;
    margin-bottom: 30px;
`;

export default function App() {
    const [characters, setCharacters] = useState<Character[]>([]);

    useEffect(() => {
        async function fetchData() {
            const res = await fetch(
                "https://potterapi-fedeperin.vercel.app/en/characters"
            );
            const json = await res.json();
            setCharacters(json);
        }

        fetchData();
    }, []);

    return (
        <Page>
            <Title>Harry Potter Characters</Title>
            <CharactersList characters={characters} />
        </Page>
    );
}