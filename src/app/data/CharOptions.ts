import CharOption from "../model/CharOption"
import CharIds from "../model/CharIds"

const options:CharOption[] = [
    {id:CharIds.NUMBERS, label:"Numbers",value: false},
    {id:CharIds.UPPER, label:"Upper Case", value: false},
    {id:CharIds.LOWER, label:"Lower Case", value: false},
    {id:CharIds.SPECIALS, label:"Special Characters",value: false}
]

export default options