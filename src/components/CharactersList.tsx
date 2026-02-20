import styled from "styled-components";
import type { Character } from "../interfaces/Character";

type Props = {
    characters: Character[];
};

const Container = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`;

const Card = styled.div`
    border: 1px solid #ccc;
    padding: 10px;
    margin: 10px;
    width: 200px;
    background: #1e1e1e;
    color: white;
    border-radius: 10px;
    text-align: center;
`;

export default function CharactersList({ characters }: Props) {
    return (
        <Container>
            {characters.map((c) => (
                <Card key={c.fullName}>
                    <img src={c.image} width="150" />
                    <h3>{c.fullName}</h3>
                    <p>Nickname: {c.nickname}</p>
                    <p>House: {c.hogwartsHouse}</p>
                </Card>
            ))}
        </Container>
    );
}