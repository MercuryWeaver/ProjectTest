import React, { useState } from "react";
import styled, { css } from "styled-components";
const Title = styled.div``;
const Subtitle = styled.div``;
const Stats = styled.div``;
const WelcomeRow = styled.div``;
const OverviewRow = styled.div``;
const StatsElem = styled.div``;

const BiodataMenu = () => (<>
    <BioHeader>
        <Title>Biodata Siswa</Title>
    </BioHeader>
    <BioContent>
        <Profile></Profile>
        <Biodata>
            <MenuButtons>
                <Button>Data Siswa</Button>
                <Button>Data Orang Tua/Wali</Button>
            </MenuButtons>
            <DataSiswa></DataSiswa>
            <DataOrtu></DataOrtu>
        </Biodata>
    </BioContent>
</>);

export default BiodataMenu;