import { CharacterComponent } from "@/src/views/components/CharacterComponent";
import { Character } from "@/src/models/Character";
import { render } from "@testing-library/react-native";

describe("CharacterComponent", () => {
    it("should render component", () => {
        const mockCharacter = new Character(
            "1",
            "Rick Sanchez",
            "Human",
            { name: "Earth (C-137)" },
            "https://example.com/rick.jpg"
        );
    
        const { getByText, getByTestId } = render(
            <CharacterComponent character={mockCharacter} />
        );
    
        expect(getByText(mockCharacter.name)).toBeTruthy();
        expect(getByText(mockCharacter.species)).toBeTruthy();
        expect(getByText(mockCharacter.location.name)).toBeTruthy();
    
        const image = getByTestId("character-image");
        expect(image.props.source.uri).toBe(mockCharacter.image);
    });
});
