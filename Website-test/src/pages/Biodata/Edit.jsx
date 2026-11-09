import React, { useState } from "react";
import styled, { css } from "styled-components";
import UserIcon from '../../assets/icons/figma-aset/basil-user-solid-2.svg?react';

const Title = styled.div``;
const SectionHeader = styled.div``;
const Board = styled.div``;
const Data = styled.div``;
const Colon = styled.div``;
const ButtonRow = styled.div``;
const Discard = styled.button``;
const Save = styled.button``;

const Input = styled.input`
    font-size: calc(20 / 1440 * 100cqi);
    width: calc(750 / 1440 * 100vw);
    color: #000000;
    background: transparent;
    border: 1px solid #BEC0EE;
    border-radius: calc(8 / 1440 * 100vw);
    padding: calc(6 / 900 * 100vh) calc(10 / 1440 * 100vw);
    box-sizing: border-box;
    outline: none;
    font-family: 'Poppins', sans-serif;
    transition: border-color .15s, box-shadow .15s, background .15s;

    ${({ $dirty }) => $dirty && css`
        border-color: #2563eb;
        background: #eff6ff;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, .25);
    `}
`;

const BioHeader = styled.div`
    display: flex;
    align-items: baseline;
    width: calc(1117 / 1440 * 100vw);
    font-family: 'Poppins', sans-serif;
    gap: calc(22 / 1440 * 100vw);
    margin-left: calc(20 / 1440 * 100vw);
    margin-top: calc(63 / 900 * 100vh);
    & > svg {
        width: calc(40 / 1440 * 100vw);
        height: calc(40 / 900 * 100vh);
        margin-left: calc(20 / 1440 * 100vw);
        flex-shrink: 0;
        path { fill: #444CD1; }
    }
    & > ${Title} {
        font-size: calc(48 / 1440 * 100cqi);
        font-weight: 700;
        color: #202372;
    }
`;

const EditWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: calc(1117 / 1440 * 100vw);
    height: calc(708 / 900 * 100vh);
    overflow-y: auto;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    gap: calc(20 / 1440 * 100vw);
    margin-left: calc(20 / 1440 * 100vw);
    margin-top: calc(45 / 900 * 100vh);

    & > ${Board} {
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        height: calc(570 / 900 * 100vh);
        padding: calc(30 / 900 * 100vh);
        border-radius: calc(15 / 1440 * 100vw);
        box-sizing: border-box;
        width: 100%;
        background: #ffffff;
        gap: calc(40 / 900 * 100vh);

        & > ${SectionHeader} {
            font-size: calc(24 / 1440 * 100cqi);
            font-weight: 700;
            color: #202372;
            margin-left: 0;
            margin-right: auto;
        }

        & > ${Data} {
            display: flex;
            align-items: center;
            text-align: left;
            gap: calc(10 / 1440 * 100vw);

            & > ${Title} {
                width: calc(250 / 1440 * 100vw);
                font-size: calc(20 / 1440 * 100cqi);
                color: #000000;
                flex-shrink: 0;
            }

            & > ${Colon} {
                font-size: calc(20 / 1440 * 100cqi);
                color: #000000;
                margin-right: calc(15 / 1440 * 100vw);
                flex-shrink: 0;
            }

            & > ${Input} {
                flex: 1;
                min-width: 0;
            }
        }
    }

    & > ${ButtonRow} {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 100%;
        gap: calc(160 / 1440 * 100vw);

        & > ${Discard} {
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: calc(15 / 1440 * 100vw);
            background: #d1444c;
            height: calc(55 / 900 * 100vh);
            width: calc(260 / 1440 * 100vw);
            font-size: calc(20 / 1440 * 100cqi);
            color: #ffffff;
            cursor: pointer;
            border: none;
            font-family: 'Poppins', sans-serif;
        }

        & > ${Save} {
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: calc(15 / 1440 * 100vw);
            background: #44D14D;
            height: calc(55 / 900 * 100vh);
            width: calc(260 / 1440 * 100vw);
            font-size: calc(20 / 1440 * 100cqi);
            color: #ffffff;
            cursor: pointer;
            border: none;
            font-family: 'Poppins', sans-serif;

            &:disabled {
                opacity: .5;
                cursor: not-allowed;
            }
        }
    }
`;

const SISWA_FIELDS = [
    ['NIS', 'Nis'],
    ['Nama Lengkap', 'SDName'],
    ['Tempat, Tanggal Lahir', 'SDDob'],
    ['Jenis Kelamin', 'SDSex'],
    ['Agama', 'SDFaith'],
    ['Alamat', 'SDAddress'],
];

const BAPAK_FIELDS = [
    ['NIK', 'DadNIK'],
    ['Nama Lengkap', 'DadName'],
    ['Tempat, Tanggal Lahir', 'DadDob'],
    ['Pekerjaan', 'DadWork'],
    ['Nomor Telepon', 'DadPhone'],
];

const IBU_FIELDS = [
    ['NIK', 'MomNIK'],
    ['Nama Lengkap', 'MomName'],
    ['Tempat, Tanggal Lahir', 'MomDob'],
    ['Pekerjaan', 'MomWork'],
    ['Nomor Telepon', 'MomPhone'],
];

const ALL_FIELDS = [...SISWA_FIELDS, ...BAPAK_FIELDS, ...IBU_FIELDS];

const INITIAL = Object.fromEntries(ALL_FIELDS.map(([, name]) => [name, '']));

const FieldGroup = ({ fields, values, set, isDirty }) => (
    <>
        {fields.map(([label, name]) => (
            <Data key={name}>
                <Title>{label}</Title>
                <Colon>:</Colon>
                <Input
                    name={name}
                    value={values[name] ?? ''}
                    onChange={set(name)}
                    $dirty={isDirty(name)}
                />
            </Data>
        ))}
    </>
);

const EditBoard = ({ onCancel, onSave }) => {
    const [values, setValues] = useState(INITIAL);

    const set = (name) => (e) =>
        setValues(v => ({ ...v, [name]: e.target.value }));

    const isDirty = (name) => values[name] !== INITIAL[name];
    const anyDirty = ALL_FIELDS.some(([, name]) => isDirty(name));

    const handleDiscard = () => {
        setValues(INITIAL);
        onCancel?.();
    };

    const handleSave = () => {
        onSave?.(values);
    };

    return (
        <>
            <BioHeader>
                <UserIcon className="icon" />
                <Title>Edit Biodata Siswa</Title>
            </BioHeader>
            <EditWrapper>
                <Board>
                    <SectionHeader>Data Siswa</SectionHeader>
                    <FieldGroup fields={SISWA_FIELDS} values={values} set={set} isDirty={isDirty} />
                </Board>
                <Board>
                    <SectionHeader>Data Bapak</SectionHeader>
                    <FieldGroup fields={BAPAK_FIELDS} values={values} set={set} isDirty={isDirty} />
                </Board>
                <Board>
                    <SectionHeader>Data Ibu</SectionHeader>
                    <FieldGroup fields={IBU_FIELDS} values={values} set={set} isDirty={isDirty} />
                </Board>
                <ButtonRow>
                    <Discard onClick={handleDiscard}>Discard dan Kembali</Discard>
                    <Save onClick={handleSave} disabled={!anyDirty}>Simpan</Save>
                </ButtonRow>
            </EditWrapper>
        </>
    );
};

export default EditBoard;