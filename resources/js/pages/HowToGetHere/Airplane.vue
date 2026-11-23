<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted, ref } from 'vue';

onMounted(() => {
    fetchUser();
});
const user = ref(null);
const isLoadingUser = ref(true);

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get('https://www.visitcamsur.com/api/user');
        user.value = res.data;
        console.log(user.value);
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};
// defineOptions({
//     name: 'how-to-get-here.airplane',
// });
</script>

<template>
    <div
        class="to-transparen relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)]"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <Head :title="`${$t('howToGetHere.airplaneTitle')} | VisitCamSur`">
            <meta name="description" :content="$t('howToGetHere.airplaneMetaDescription')" />
            <meta property="og:type" content="website" />
            <meta property="og:title" :content="`${$t('howToGetHere.airplaneTitle')} | VisitCamSur`" />
            <meta property="og:description" :content="$t('howToGetHere.airplaneMetaDescription')" />
            <meta property="og:image" content="https://qa.book.visitcamsur.com/images/home_test/travel-air.jpg" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" :content="`${$t('howToGetHere.airplaneTitle')} | VisitCamSur`" />
            <meta name="twitter:description" :content="$t('howToGetHere.airplaneMetaDescription')" />
            <meta name="twitter:image" content="https://qa.book.visitcamsur.com/images/home_test/travel-air.jpg" />
        </Head>

        <AppHeader :user="user" :isLoading="isLoadingUser" overlay :on-light="false" />

        <section class="container mx-auto mt-4 font-sans md:mt-6">
            <div class="relative z-10 mx-10 flex min-h-screen flex-col py-8">
                <h1 class="mb-10 text-3xl font-bold text-gray-800">{{ $t('howToGetHere.airplaneTitle') }}</h1>
                <div class="flex flex-col items-center gap-4">
                    <!-- <p class="text-gray-600">Discover the best ways to reach our destination, whether by air, bus, or private vehicle. Plan your trip with ease and enjoy a seamless travel experience.</p> -->
                    <div class="flex w-full flex-col rounded-4xl bg-white p-6 shadow-lg md:h-100">
                        <div class="mx-5 my-6 flex justify-between md:mb-32">
                            <div class="flex flex-col">
                                <div class="text-3xl font-bold md:text-6xl">MNL</div>
                                <div class="tracking-widest md:text-2xl">{{ $t('howToGetHere.manila') }}</div>
                            </div>
                            <div class="mt-6 items-center">
                                <svg class="md:h-15 md:w-15" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_30_55)">
                                        <g opacity="0.745098">
                                            <path
                                                d="M169 76H169.25H171.75H172V77H173V78H174V79H175V80H176V81H177V82H178V83H179V84H178V83H177V82H176V81H175V80H174V79H173V78H172V77H171.75H169.25H169V76Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M172 77V76H171.75H169.25H169V77H169.25H171.75H172ZM172 77H173V78M172 77V78H173M173 78H174V79M173 78V79H174M174 79H175V80M174 79V80H175M175 80H176V81M175 80V81H176M176 81H177V82M176 81V82H177M177 82H178V83M177 82V83H178M178 83H179V84H178V83Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M166 77H167V78H166V77Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M162 78H164V79H162V78Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M158 79H160V80H158V79Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M154 80H156V81H154V80Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M151 81H152V82H151V81Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M147 82H149V83H147V82Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M143 83H145V84H143V83Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M139 84H141V85H139V84Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M135 85H137V86H135V85Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M132 86H133V87H132V86Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M130 87H131V88H130V87Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path
                                                d="M184 88H185V89H186V90H187V91H188V92H189V93H190V94H191V95H192V96H193V97H194V98H193V97H192V96H191V95H190V94H189V93H188V92H187V91H186V90H185V89H184V88Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M185 89V88H184V89H185ZM185 89H186V90M185 89V90H186M186 90H187V91M186 90V91H187M187 91H188V92M187 91V92H188M188 92H189V93M188 92V93H189M189 93H190V94M189 93V94H190M190 94H191V95M190 94V95H191M191 95H192V96M191 95V96H192M192 96H193V97M192 96V97H193M193 97H194V98H193V97Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M131 89H132V90H131V89Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M132 91H133V92H132V91Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M134 94H135V95H134V94Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M135 96H136V97H135V96Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M136 98H137V99H138V100H137V99H136V98Z" fill="#398CD2" />
                                            <path d="M137 99V98H136V99H137ZM137 99H138V100H137V99Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M138 101H139V102H138V101Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path
                                                d="M199 102H200V103H201V104H202V105H203V106H204V107H205V108H206V109H207V110H208V111H207V110H206V109H205V108H204V107H203V106H202V105H201V104H200V103H199V102Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M200 103V102H199V103H200ZM200 103H201V104M200 103V104H201M201 104H202V105M201 104V105H202M202 105H203V106M202 105V106H203M203 106H204V107M203 106V107H204M204 107H205V108M204 107V108H205M205 108H206V109M205 108V109H206M206 109H207V110M206 109V110H207M207 110H208V111H207V110Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M139 103H140V104H139V103Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M140 105H141V106H142V107H141V106H140V105Z" fill="#398CD2" />
                                            <path d="M141 106V105H140V106H141ZM141 106H142V107H141V106Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M142 108H143V109H142V108Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M143 110H144V111H143V110Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M144 112H145V113H146V114H145V113H144V112Z" fill="#398CD2" />
                                            <path d="M145 113V112H144V113H145ZM145 113H146V114H145V113Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M146 115H147V116H146V115Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path
                                                d="M214 116H215V117H216V118H217V119H218V120H219V121H220V122H221V123H222V124H223V125H222V124H221V123H220V122H219V121H218V120H217V119H216V118H215V117H214V116Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M215 117V116H214V117H215ZM215 117H216V118M215 117V118H216M216 118H217V119M216 118V119H217M217 119H218V120M217 119V120H218M218 120H219V121M218 120V121H219M219 121H220V122M219 121V122H220M220 122H221V123M220 122V123H221M221 123H222V124M221 123V124H222M222 124H223V125H222V124Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M147 117H148V118H147V117Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M149 120H150V121H149V120Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M150 122H151V123H150V122Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M151 124H152V125H153V126H152V125H151V124Z" fill="#398CD2" />
                                            <path d="M152 125V124H151V125H152ZM152 125H153V126H152V125Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M153 127H154V128H153V127Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M154 129H155V130H154V129Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path
                                                d="M228 129H229V130H230V131H231V132H232V133H233V134H234V135H235V136H236V137H237V138H238V139H237V138H236V137H235V136H234V135H233V134H232V133H231V132H230V131H229V130H228V129Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M229 130V129H228V130H229ZM229 130H230V131M229 130V131H230M230 131H231V132M230 131V132H231M231 132H232V133M231 132V133H232M232 133H233V134M232 133V134H233M233 134H234V135M233 134V135H234M234 135H235V136M234 135V136H235M235 136H236V137M235 136V137H236M236 137H237V138M236 137V138H237M237 138H238V139H237V138Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <g opacity="0.745098">
                                            <path d="M155 131H156V132H157V133H156V132H155V131Z" fill="#398CD2" />
                                            <path d="M156 132V131H155V132H156ZM156 132H157V133H156V132Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M157 134H158V135H157V134Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M158 136H159V137H158V136Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M160 139H161V140H160V139Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M161 141H162V142H161V141Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M162 143H163V144H164V145H163V144H162V143Z" fill="#398CD2" />
                                            <path d="M163 144V143H162V144H163ZM163 144H164V145H163V144Z" stroke="#398CD2" />
                                        </g>
                                        <g opacity="0.745098">
                                            <path
                                                d="M243 143H244V144H245V145H246V146H247V147H248V148H249V149H250V150H251V151H252V152H251V151H250V150H249V149H248V148H247V147H246V146H245V145H244V144H243V143Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M244 144V143H243V144H244ZM244 144H245V145M244 144V145H245M245 145H246V146M245 145V146H246M246 146H247V147M246 146V147H247M247 147H248V148M247 147V148H248M248 148H249V149M248 148V149H249M249 149H250V150M249 149V150H250M250 150H251V151M250 150V151H251M251 151H252V152H251V151Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M164 146H165V147H164V146Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M165 148H166V149H165V148Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M166 150H167V151H168V152H167V151H166V150Z" fill="#398CD2" />
                                            <path d="M167 151V150H166V151H167ZM167 151H168V152H167V151Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M168 153H169V154H168V153Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M169 155H170V156H169V155Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M170 157H171V158H172V159H171V158H170V157Z" fill="#398CD2" />
                                            <path d="M171 158V157H170V158H171ZM171 158H172V159H171V158Z" stroke="#398CD2" />
                                        </g>
                                        <g opacity="0.745098">
                                            <path
                                                d="M258 157H259V158H260V159H261V160H262V161H263V162H264V163H265V164H266V165H267V166H266V165H265V164H264V163H263V162H262V161H261V160H260V159H259V158H258V157Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M259 158V157H258V158H259ZM259 158H260V159M259 158V159H260M260 159H261V160M260 159V160H261M261 160H262V161M261 160V161H262M262 161H263V162M262 161V162H263M263 162H264V163M263 162V163H264M264 163H265V164M264 163V164H265M265 164H266V165M265 164V165H266M266 165H267V166H266V165Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M172 160H173V161H172V160Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M173 162H174V163H173V162Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M175 165H176V166H175V165Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M176 167H177V168H176V167Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M177 169H178V170H179V171H178V170H177V169Z" fill="#398CD2" />
                                            <path d="M178 170V169H177V170H178ZM178 170H179V171H178V170Z" stroke="#398CD2" />
                                        </g>
                                        <g opacity="0.745098">
                                            <path
                                                d="M273 171H274V172H275V173H276V174H277V175H278V176H279V177H280V178H281V179H282V180H281V179H280V178H279V177H278V176H277V175H276V174H275V173H274V172H273V171Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M274 172V171H273V172H274ZM274 172H275V173M274 172V173H275M275 173H276V174M275 173V174H276M276 174H277V175M276 174V175H277M277 175H278V176M277 175V176H278M278 176H279V177M278 176V177H279M279 177H280V178M279 177V178H280M280 178H281V179M280 178V179H281M281 179H282V180H281V179Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M179 172H180V173H179V172Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M180 174H181V175H180V174Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M181 176H182V177H183V178H182V177H181V176Z" fill="#398CD2" />
                                            <path d="M182 177V176H181V177H182ZM182 177H183V178H182V177Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M183 179H184V180H183V179Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M184 181H185V182H184V181Z" fill="#398CD2" stroke="#398CD2" />
                                        <path
                                            opacity="0.745098"
                                            d="M433 182H433.25H435.75H436V183H435.75H433.25H433V182Z"
                                            fill="#398CD2"
                                            stroke="#398CD2"
                                        />
                                        <path
                                            opacity="0.745098"
                                            d="M444 182H444.25H446.75H447V183H446.75H444.25H444V182Z"
                                            fill="#398CD2"
                                            stroke="#398CD2"
                                        />
                                        <g opacity="0.745098">
                                            <path d="M185 183H186V184H187V185H186V184H185V183Z" fill="#398CD2" />
                                            <path d="M186 184V183H185V184H186ZM186 184H187V185H186V184Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M429 183H431V184H429V183Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M449 183H450V184H449V183Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M426 184H428V185H426V184Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M452 184H453V185H452V184Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path
                                                d="M288 185H289V186H290V187H291V188H292V189H293V190H294V191H295V192H296V193H295V192H294V191H293V190H292V189H291V188H290V187H289V186H288V185Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M289 186V185H288V186H289ZM289 186H290V187M289 186V187H290M290 187H291V188M290 187V188H291M291 188H292V189M291 188V189H292M292 189H293V190M292 189V190H293M293 190H294V191M293 190V191H294M294 191H295V192M294 191V192H295M295 192H296V193H295V192Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M422 185H424V186H422V185Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M454 185H455V186H454V185Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M187 186H188V187H187V186Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M418 186H420V187H418V186Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M456 186H457V187H458V188H457V187H456V186Z" fill="#398CD2" />
                                            <path d="M457 187V186H456V187H457ZM457 187H458V188H457V187Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M414 187H416V188H414V187Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M188 188H189V189H188V188Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M411 188H413V189H411V188Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path
                                                d="M459 188H460V189H461V190H462V191H463V192H464V193H465V194H464V193H463V192H462V191H461V190H460V189H459V188Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M460 189V188H459V189H460ZM460 189H461V190M460 189V190H461M461 190H462V191M461 190V191H462M462 191H463V192M462 191V192H463M463 192H464V193M463 192V193H464M464 193H465V194H464V193Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M407 189H409V190H407V189Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M403 190H405V191H403V190Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M190 191H191V192H190V191Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M399 191H401V192H399V191Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M396 192H398V193H396V192Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M191 193H192V194H191V193Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M392 193H394V194H392V193Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M388 194H390V195H388V194Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M192 195H193V196H194V197H193V196H192V195Z" fill="#398CD2" />
                                            <path d="M193 196V195H192V196H193ZM193 196H194V197H193V196Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M385 195H386V196H385V195Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M381 196H383V197H381V196Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M466 196H467V197H468V198H467V197H466V196Z" fill="#398CD2" />
                                            <path d="M467 197V196H466V197H467ZM467 197H468V198H467V197Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M377 197H379V198H377V197Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M194 198H195V199H194V198Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path
                                                d="M302 198H303V199H304V200H305V201H306V202H307V203H308V204H309V205H310V206H311V207H310V206H309V205H308V204H307V203H306V202H305V201H304V200H303V199H302V198Z"
                                                fill="#398CD2"
                                            />
                                            <path
                                                d="M303 199V198H302V199H303ZM303 199H304V200M303 199V200H304M304 200H305V201M304 200V201H305M305 201H306V202M305 201V202H306M306 202H307V203M306 202V203H307M307 203H308V204M307 203V204H308M308 204H309V205M308 204V205H309M309 205H310V206M309 205V206H310M310 206H311V207H310V206Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M373 198H375V199H373V198Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M370 199H371V200H370V199Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M468 199H469V200H468V199Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M195 200H196V201H195V200Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M366 200H368V201H366V200Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M362 201H364V202H362V201Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M469 201H470V203H469V201Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M196 202H197V203H198V204H197V203H196V202Z" fill="#398CD2" />
                                            <path d="M197 203V202H196V203H197ZM197 203H198V204H197V203Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M358 202H360V203H358V202Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M355 203H356V204H355V203Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M351 204H353V205H351V204Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M470 204H471V206H470V204Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M198 205H199V206H198V205Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M347 205H349V206H347V205Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M343 206H345V207H343V206Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M199 207H200V208H199V207Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M340 207H342V208H340V207Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M336 208H338V209H336V208Z" fill="#398CD2" stroke="#398CD2" />
                                        <path
                                            opacity="0.745098"
                                            d="M471 208H472V208.25V218.75V219H471V218.75V208.25V208Z"
                                            fill="#398CD2"
                                            stroke="#398CD2"
                                        />
                                        <path opacity="0.745098" d="M332 209H334V210H332V209Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M201 210H202V211H201V210Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M329 210H330V211H329V210Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M325 211H327V212H325V211Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M202 212H203V213H202V212Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M317 212H318V213H319V214H318V213H317V212Z" fill="#398CD2" />
                                            <path d="M318 213V212H317V213H318ZM318 213H319V214H318V213Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M321 212H323V213H321V212Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M203 214H204V215H203V214Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M205 217H206V218H205V217Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M206 219H207V220H206V219Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M207 221H208V222H209V223H208V222H207V221Z" fill="#398CD2" />
                                            <path d="M208 222V221H207V222H208ZM208 222H209V223H208V222Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M470 222H471V223H470V222Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M209 224H210V225H209V224Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M469 225H470V226H469V225Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M210 226H211V227H210V226Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M468 227H469V228H468V227Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M211 228H212V229H213V230H212V229H211V228Z" fill="#398CD2" />
                                            <path d="M212 229V228H211V229H212ZM212 229H213V230H212V229Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M467 229H468V230H467V229Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M213 231H214V232H213V231Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M466 231H467V232H466V233H465V232H466V231Z" fill="#398CD2" />
                                            <path d="M466 232H467V231H466V232ZM466 232V233H465V232H466Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M214 233H215V234H214V233Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M463 235H464V236H463V237H462V238H461V239H460V238H461V237H462V236H463V235Z" fill="#398CD2" />
                                            <path
                                                d="M463 236H464V235H463V236ZM463 236V237H462M463 236H462V237M462 237V238H461M462 237H461V238M461 238V239H460V238H461Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M66 236H68V237H66V236Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M71 236H72V237H73V238H74V239H73V238H72V237H71V236Z" fill="#398CD2" />
                                            <path d="M72 237V236H71V237H72ZM72 237H73V238M72 237V238H73M73 238H74V239H73V238Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M216 236H217V237H216V236Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M62 237H64V238H62V237Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M59 238H61V239H59V238Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M217 238H218V239H217V238Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M55 239H57V240H55V239Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M51 240H53V241H51V240Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M76 240H77V241H78V242H77V241H76V240Z" fill="#398CD2" />
                                            <path d="M77 241V240H76V241H77ZM77 241H78V242H77V241Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M216 240H218V241H216V240Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M457 240H458V241H457V240Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M47 241H49V242H47V241Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M212 241H214V242H212V241Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M44 242H46V243H44V242Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M208 242H210V243H208V242Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M454 242H455V243H454V242Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M40 243H42V244H40V243Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M80 243H81V244H82V245H83V246H82V245H81V244H80V243Z" fill="#398CD2" />
                                            <path d="M81 244V243H80V244H81ZM81 244H82V245M81 244V245H82M82 245H83V246H82V245Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M205 243H207V244H205V243Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M452 243H453V244H452V243Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M201 244H203V245H201V244Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M449 244H450V245H449V244Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M40 245H41V246H40V245Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M197 245H199V246H197V245Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M445 245H447V246H445V245Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M194 246H195V247H194V246Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M441 246H443V247H441V246Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M41 247H42V248H41V247Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M85 247H86V248H87V249H86V248H85V247Z" fill="#398CD2" />
                                            <path d="M86 248V247H85V248H86ZM86 248H87V249H86V248Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M190 247H192V248H190V247Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M438 247H440V248H438V247Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M186 248H188V249H186V248Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M434 248H436V249H434V248Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M42 249H43V250H44V251H43V250H42V249Z" fill="#398CD2" />
                                            <path d="M43 250V249H42V250H43ZM43 250H44V251H43V250Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M182 249H184V250H182V249Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M430 249H432V250H430V249Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M89 250H90V251H91V252H92V253H91V252H90V251H89V250Z" fill="#398CD2" />
                                            <path d="M90 251V250H89V251H90ZM90 251H91V252M90 251V252H91M91 252H92V253H91V252Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M179 250H180V251H179V250Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M427 250H429V251H427V250Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M175 251H177V252H175V251Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M423 251H425V252H423V251Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M44 252H45V253H44V252Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M171 252H173V253H171V252Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M419 252H421V253H419V252Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M167 253H169V254H167V253Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M415 253H417V254H415V253Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M45 254H46V255H45V254Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M94 254H95V255H96V256H97V257H96V256H95V255H94V254Z" fill="#398CD2" />
                                            <path d="M95 255V254H94V255H95ZM95 255H96V256M95 255V256H96M96 256H97V257H96V256Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M164 254H165V255H164V254Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M412 254H414V255H412V254Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M160 255H162V256H160V255Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M408 255H410V256H408V255Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M46 256H47V257H48V258H47V257H46V256Z" fill="#398CD2" />
                                            <path d="M47 257V256H46V257H47ZM47 257H48V258H47V257Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M156 256H158V257H156V256Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M404 256H406V257H404V256Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M98 257H99V258H100V259H101V260H100V259H99V258H98V257Z" fill="#398CD2" />
                                            <path
                                                d="M99 258V257H98V258H99ZM99 258H100V259M99 258V259H100M100 259H101V260H100V259Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M152 257H154V258H152V257Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M400 257H402V258H400V257Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M149 258H151V259H149V258Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M397 258H399V259H397V258Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M48 259H49V260H48V259Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M145 259H147V260H145V259Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M393 259H395V260H393V259Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M141 260H143V261H141V260Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M389 260H391V261H389V260Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M49 261H50V262H49V261Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M103 261H104V262H105V263H106V264H105V263H104V262H103V261Z" fill="#398CD2" />
                                            <path
                                                d="M104 262V261H103V262H104ZM104 262H105V263M104 262V263H105M105 263H106V264H105V263Z"
                                                stroke="#398CD2"
                                            />
                                        </g>
                                        <path opacity="0.745098" d="M138 261H139V262H138V261Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M385 261H387V262H385V261Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M134 262H136V263H134V262Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M382 262H384V263H382V262Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M50 263H51V264H52V265H51V264H50V263Z" fill="#398CD2" />
                                            <path d="M51 264V263H50V264H51ZM51 264H52V265H51V264Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M130 263H132V264H130V263Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M378 263H380V264H378V263Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M126 264H128V265H126V264Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M374 264H376V265H374V264Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M108 265H109V266H110V267H109V266H108V265Z" fill="#398CD2" />
                                            <path d="M109 266V265H108V266H109ZM109 266H110V267H109V266Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M123 265H124V266H123V265Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M370 265H372V266H370V265Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M52 266H53V267H52V266Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M119 266H121V267H119V266Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M367 266H369V267H367V266Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M115 267H117V268H115V267Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M363 267H365V268H363V267Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M53 268H54V269H53V268Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M112 268H113V269H112V268Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M359 268H361V269H359V268Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M355 269H357V270H355V269Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M352 270H354V271H352V270Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M55 271H56V272H55V271Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M348 271H350V272H348V271Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M344 272H346V273H344V272Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M56 273H57V274H56V273Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M340 273H342V274H340V273Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M337 274H339V275H337V274Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M57 275H58V276H59V277H58V276H57V275Z" fill="#398CD2" />
                                            <path d="M58 276V275H57V276H58ZM58 276H59V277H58V276Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M333 275H335V276H333V275Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M329 276H331V277H329V276Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M326 277H328V278H326V277Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M59 278H60V279H59V278Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M322 278H324V279H322V278Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M318 279H320V280H318V279Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M60 280H61V281H60V280Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M314 280H316V281H314V280Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M311 281H313V282H311V281Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M61 282H62V283H63V284H62V283H61V282Z" fill="#398CD2" />
                                            <path d="M62 283V282H61V283H62ZM62 283H63V284H62V283Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M307 282H309V283H307V282Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M303 283H305V284H303V283Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M299 284H301V285H299V284Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M63 285H64V286H63V285Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M296 285H298V286H296V285Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M292 286H294V287H292V286Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M64 287H65V288H64V287Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M288 287H290V288H288V287Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M284 288H286V289H284V288Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M65 289H66V290H67V291H66V290H65V289Z" fill="#398CD2" />
                                            <path d="M66 290V289H65V290H66ZM66 290H67V291H66V290Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M281 289H283V290H281V289Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M277 290H279V291H277V290Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M273 291H275V292H273V291Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M67 292H68V293H67V292Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M269 292H271V293H269V292Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M266 293H268V294H266V293Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M68 294H69V295H68V294Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M262 294H264V295H262V294Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M258 295H260V296H258V295Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M254 296H256V297H254V296Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M70 297H71V298H70V297Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M251 297H253V298H251V297Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M247 298H249V299H247V298Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M71 299H72V300H71V299Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M243 299H245V300H243V299Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M239 300H241V301H239V300Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M72 301H73V302H72V301Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M236 301H238V302H236V301Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M232 302H234V303H232V302Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M228 303H230V304H228V303Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M74 304H75V305H74V304Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M225 304H227V305H225V304Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M221 305H223V306H221V305Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M75 306H76V307H75V306Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M217 306H219V307H217V306Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M213 307H215V308H213V307Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M76 308H77V309H78V310H77V309H76V308Z" fill="#398CD2" />
                                            <path d="M77 309V308H76V309H77ZM77 309H78V310H77V309Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M210 308H212V309H210V308Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M206 309H208V310H206V309Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M202 310H204V311H202V310Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M78 311H79V312H78V311Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M198 311H200V312H198V311Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M195 312H197V313H195V312Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M79 313H80V314H79V313Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M191 313H193V314H191V313Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M187 314H189V315H187V314Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M80 315H81V316H82V317H81V316H80V315Z" fill="#398CD2" />
                                            <path d="M81 316V315H80V316H81ZM81 316H82V317H81V316Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M183 315H185V316H183V315Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M180 316H182V317H180V316Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M176 317H178V318H176V317Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M82 318H83V319H82V318Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M172 318H174V319H172V318Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M168 319H170V320H168V319Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M83 320H84V321H83V320Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M165 320H167V321H165V320Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M161 321H163V322H161V321Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M157 322H159V323H157V322Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M85 323H86V324H85V323Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M153 323H155V324H153V323Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M150 324H152V325H150V324Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M86 325H87V326H86V325Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M146 325H148V326H146V325Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M142 326H144V327H142V326Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M87 327H88V328H87V327Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M138 327H140V328H138V327Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M135 328H137V329H135V328Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M131 329H133V330H131V329Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M89 330H90V331H89V330Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M127 330H129V331H127V330Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M124 331H126V332H124V331Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M90 332H91V333H90V332Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M120 332H122V333H120V332Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M116 333H118V334H116V333Z" fill="#398CD2" stroke="#398CD2" />
                                        <g opacity="0.745098">
                                            <path d="M91 334H92V335H93V336H92V335H91V334Z" fill="#398CD2" />
                                            <path d="M92 335V334H91V335H92ZM92 335H93V336H92V335Z" stroke="#398CD2" />
                                        </g>
                                        <path opacity="0.745098" d="M112 334H114V335H112V334Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M109 335H111V336H109V335Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M105 336H107V337H105V336Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M93 337H94V338H93V337Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M101 337H103V338H101V337Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M97 338H99V339H97V338Z" fill="#398CD2" stroke="#398CD2" />
                                        <path opacity="0.745098" d="M94 339H95V340H94V339Z" fill="#398CD2" stroke="#398CD2" />
                                        <path
                                            opacity="0.745098"
                                            d="M53 405H53.25H458.75C459 404.917 459.083 405 459 405.25V447.75V448H458V447.75V406.25C458.083 406 458 405.917 457.75 406H54.25H54V406.25V447.75V448H53V447.75V405.25V405Z"
                                            fill="#398CD2"
                                            stroke="#398CD2"
                                        />
                                        <path
                                            d="M167 77H167.25H171.75H172V78H173V79H174V80H175V81H176V82H177V83H178V84H180V85H181V86H182V87H183V88H184V89H185V90H186V91H187V92H188V93H189V94H190V95H191V96H192V97H193V98H195V99H196V100H197V101H198V102H199V103H200V104H201V105H202V106H203V107H204V108H205V109H206V110H207V111H209V112H210V113H211V114H212V115H213V116H214V117H215V118H216V119H217V120H218V121H219V122H220V123H221V124H222V125H224V126H225V127H226V128H227V129H228V130H229V131H230V132H231V133H232V134H233V135H234V136H235V137H236V138H237V139H239V140H240V141H241V142H242V143H243V144H244V145H245V146H246V147H247V148H248V149H249V150H250V151H251V152H253V153H254V154H255V155H256V156H257V157H258V158H259V159H260V160H261V161H262V162H263V163H264V164H265V165H266V166H268V167H269V168H270V169H271V170H272V171H273V172H274V173H275V174H276V175H277V176H278V177H279V178H280V179H281V180H283V181H284V182H285V183H286V184H287V185H288V186H289V187H290V188H291V189H292V190H293V191H294V192H295V193H297V194H298V195H299V196H300V197H301V198H302V199H303V200H304V201H305V202H306V203H307V204H308V205H309V206H310V207H312V208H313V209H314V210H315V211H316V212H317V213H318V214H319V213H319.25H322.75H323V212H323.25H326.75H327V211H327.25H329.75H330V210H330.25H333.75H334V209H334.25H337.75H338V208H338.25H341.75H342V207H342.25H344.75H345V206H345.25H348.75H349V205H349.25H352.75H353V204H353.25H355.75H356V203H356.25H359.75H360V202H360.25H363.75H364V201H364.25H367.75H368V200H368.25H370.75H371V199H371.25H374.75H375V198H375.25H378.75H379V197H379.25H382.75H383V196H383.25H385.75H386V195H386.25H389.75H390V194H390.25H393.75H394V193H394.25H397.75H398V192H398.25H400.75H401V191H401.25H404.75H405V190H405.25H408.75H409V189H409.25H412.75H413V188H413.25H415.75H416V187H416.25H419.75H420V186H420.25H423.75H424V185H424.25H427.75H428V184H428.25H430.75H431V183H431.25H435.75H436V182H436.25H443.75H444V183H444.25H448.75H449V184H449.25H451.75H452V185C452.25 185 452.833 185 453.75 185H454V186H456V187H457V188H459V189H460V190H461V191H462V192H463V193H464V194H465V195H466V197H467V198H468V200H469V200.25V202.75V203H470V203.25V205.75V206H471V206.25V221.75V222H470V222.25V224.75V225H469V227H468C468 227.25 468 227.833 468 228.75V229H467V231H466V232H465V234H464V235H463V236H462V237H461V238H460V239H459V240H457V241H456V242H454V243H452V244H451.75H449.25H449V245H448.75H445.25H445V246H444.75H441.25H441V247H440.75H438.25H438V248H437.75H434.25H434V249H433.75H430.25H430V250H429.75H427.25H427V251H426.75H423.25H423V252H422.75H419.25H419V253H418.75H415.25H415V254H414.75H412.25H412V255H411.75H408.25H408V256H407.75H404.25H404V257H403.75H400.25H400V258H399.75H397.25H397V259H396.75H393.25H393V260H392.75H389.25H389V261H388.75H385.25H385V262H384.75H382.25H382V263H381.75H378.25H378V264H377.75H374.25H374V265H373.75H370.25H370V266H369.75H367.25H367V267H366.75H363.25H363V268H362.75H359.25H359V269H358.75H355.25H355V270H354.75H352.25H352V271H351.75H348.25H348V272H347.75H344.25H344V273H343.75H340.25H340V274H339.75H337.25H337V275H336.75H333.25H333V276H332.75H329.25H329V277H328.75H326.25H326V278H325.75H322.25H322V279H321.75H318.25H318V280H317.75H314.25H314V281H313.75H311.25H311V282H310.75H307.25H307V283H306.75H303.25H303V284H302.75H299.25H299V285H298.75H296.25H296V286H295.75H292.25H292V287H291.75H288.25H288V288H287.75H284.25H284V289H283.75H281.25H281V290H280.75H277.25H277V291H276.75H273.25H273V292H272.75H269.25H269V293H268.75H266.25H266V294H265.75H262.25H262V295H261.75H258.25H258V296H257.75H254.25H254V297H253.75H251.25H251V298H250.75H247.25H247V299H246.75H243.25H243V300H242.75H239.25H239V301H238.75H236.25H236V302H235.75H232.25H232V303H231.75H228.25H228V304H227.75H225.25H225V305H224.75H221.25H221V306H220.75H217.25H217V307H216.75H213.25H213V308H212.75H210.25H210V309H209.75H206.25H206V310H205.75H202.25H202V311H201.75H198.25H198V312H197.75H195.25H195V313H194.75H191.25H191V314H190.75H187.25H187V315H186.75H183.25H183V316H182.75H180.25H180V317H179.75H176.25H176V318H175.75H172.25H172V319H171.75H168.25H168V320H167.75H165.25H165V321H164.75H161.25H161V322H160.75H157.25H157V323H156.75H153.25H153V324H152.75H150.25H150V325H149.75H146.25H146V326H145.75H142.25H142V327H141.75H138.25H138V328H137.75H135.25H135V329H134.75H131.25H131V330H130.75H127.25H127V331H126.75H124.25H124V332H123.75H120.25H120V333H119.75H116.25H116V334H115.75H112.25H112V335H111.75H109.25H109V336H108.75H105.25H105V337H104.75H101.25H101V338H100.75H97.25H97V339H96.75H94.25H94C94 338.75 94 338.167 94 337.25V337H93V335H92V334H91C91 333.75 91 333.167 91 332.25V332H90V330H89V329H88V327H87C87 326.75 87 326.167 87 325.25V325H86V323H85V322H84V320H83C83 319.75 83 319.167 83 318.25V318H82V316H81V315H80V313H79C79 312.75 79 312.167 79 311.25V311H78V309H77V308H76C76 307.75 76 307.167 76 306.25V306H75V304H74V303H73V301H72C72 300.75 72 300.167 72 299.25V299H71V297H70V296H69V294H68C68 293.75 68 293.167 68 292.25V292H67V290H66V289H65V287H64C64 286.75 64 286.167 64 285.25V285H63V283H62V282H61V280H60C60 279.75 60 279.167 60 278.25V278H59V276H58V275H57C57 274.75 57 274.167 57 273.25V273H56V271H55V270H54V268H53C53 267.75 53 267.167 53 266.25V266H52V264H51V263H50V261H49C49 260.75 49 260.167 49 259.25V259H48V257H47V256H46V254H45C45 253.75 45 253.167 45 252.25V252H44V250H43V249H42V247H41V245H40V244H42V243H42.25H45.75H46V242H46.25H48.75H49V241H49.25H52.75H53V240H53.25H56.75H57V239H57.25H60.75H61V238H61.25H63.75H64V237H64.25H67.75H68V236H68.25H70.75H71V237H72V238H73V239H75V240H76V241H77V242H79V243H80V244H81V245H82V246H84V247H85V248H86V249H88V250H89V251H90V252H91V253H93V254H94V255H95V256H96V257H98V258H99V259H100V260H102V261H103V262H104V263H105V264H107V265H108V266H109V267H111V268H112V269H113V268H113.25H116.75H117V267H117.25H120.75H121V266H121.25H123.75H124V265H124.25H127.75H128V264H128.25H131.75H132V263H132.25H135.75H136V262H136.25H138.75H139V261H139.25H142.75H143V260H143.25H146.75H147V259H147.25H150.75H151V258H151.25H153.75H154V257H154.25H157.75H158V256H158.25H161.75H162V255H162.25H164.75H165V254H165.25H168.75H169V253H169.25H172.75H173V252H173.25H176.75H177V251H177.25H179.75H180V250H180.25H183.75H184V249H184.25H187.75H188V248H188.25H191.75H192V247H192.25H194.75H195V246H195.25H198.75H199V245H199.25H202.75H203V244H203.25H206.75H207V243H207.25H209.75H210V242H210.25H213.75H214V241H214.25H217.75H218V240.75V238.25V238H217V236H216V235H215V233H214C214 232.75 214 232.167 214 231.25V231H213V229H212V228H211V226H210C210 225.75 210 225.167 210 224.25V224H209V222H208V221H207C207 220.75 207 220.167 207 219.25V219H206V217H205V216H204V214H203C203 213.75 203 213.167 203 212.25V212H202V210H201V209H200V207H199C199 206.75 199 206.167 199 205.25V205H198V203H197V202H196V200H195C195 199.75 195 199.167 195 198.25V198H194V196H193V195H192C192 194.75 192 194.167 192 193.25V193H191V191H190V190H189V188H188C188 187.75 188 187.167 188 186.25V186H187V184H186V183H185V181H184C184 180.75 184 180.167 184 179.25V179H183V177H182V176H181V174H180C180 173.75 180 173.167 180 172.25V172H179V170H178V169H177C177 168.75 177 168.167 177 167.25V167H176V165H175V164H174V162H173C173 161.75 173 161.167 173 160.25V160H172V158H171V157H170V155H169C169 154.75 169 154.167 169 153.25V153H168V151H167V150H166V148H165C165 147.75 165 147.167 165 146.25V146H164V144H163V143H162C162 142.75 162 142.167 162 141.25V141H161V139H160V138H159V136H158C158 135.75 158 135.167 158 134.25V134H157V132H156V131H155V129H154C154 128.75 154 128.167 154 127.25V127H153V125H152V124H151C151 123.75 151 123.167 151 122.25V122H150V120H149V119H148V117H147C147 116.75 147 116.167 147 115.25V115H146V113H145V112H144V110H143C143 109.75 143 109.167 143 108.25V108H142V106H141V105H140V103H139C139 102.75 139 102.167 139 101.25V101H138V99H137V98H136C136 97.75 136 97.1667 136 96.25V96H135V94H134V93H133V91H132C132 90.75 132 90.1667 132 89.25V89H131V87H133V86H133.25H136.75H137V85H137.25H140.75H141V84H141.25H144.75H145V83H145.25H148.75H149V82H149.25H151.75H152V81H152.25H155.75H156V80H156.25H159.75H160V79H160.25H163.75H164V78H164.25H166.75H167V77Z"
                                            fill="#398CD2"
                                            stroke="#398CD2"
                                        />
                                        <path
                                            d="M54 406H54.25H457.75C458 405.917 458.083 406 458 406.25V447.75V448H457.75H54.25C54 448.083 53.9167 448 54 447.75V406.25V406Z"
                                            fill="#398CD2"
                                            stroke="#398CD2"
                                        />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_30_55">
                                            <rect width="512" height="512" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                            <div class="flex flex-col items-end md:items-center">
                                <div class="text-3xl font-bold md:text-6xl">DRP</div>
                                <div class="tracking-widest md:text-2xl">{{ $t('howToGetHere.daraga') }}</div>
                            </div>
                        </div>
                        <div class="flex border-t border-gray-300">
                            <div class="mt-10 flex w-1/2 items-center justify-center gap-1 text-gray-500">
                                <svg class="h-auto w-6 md:h-10 md:w-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                                        stroke="gray"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                    <path d="M11 8V13H16" stroke="gray" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <p class="text-sm md:text-2xl">{{ $t('howToGetHere.flightDuration') }}</p>
                            </div>
                            <div class="mt-10 flex w-1/2 items-center justify-center gap-1 text-gray-500">
                                <svg class="h-auto w-6 md:h-10 md:w-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M19 19H5V8H19M16 1V3H8V1H6V3H5C3.89 3 3 3.89 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H18V1M17 12H12V17H17V12Z"
                                        fill="gray"
                                    />
                                </svg>
                                <p class="text-sm md:text-2xl">{{ $t('howToGetHere.dailyFlights') }}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mt-10 items-start text-2xl font-bold">{{ $t('howToGetHere.availableAirlines') }}</div>
                <div class="my-4 flex flex-col gap-4 md:flex-row">
                    <div class="flex items-center gap-4 rounded-xl bg-skyblue p-4 shadow-lg md:w-1/2">
                        <div class="rounded-full bg-white p-4">
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M20.5595 3.9101C21.1495 4.5001 21.1495 5.4501 20.5595 6.0301L16.6695 9.9201L18.7895 19.1101L17.3795 20.5301L13.4995 13.1001L9.59945 17.0001L9.95945 19.4701L8.88945 20.5301L7.12945 17.3501L3.93945 15.5801L4.99945 14.5001L7.49945 14.8701L11.3695 11.0001L3.93945 7.0901L5.35945 5.6801L14.5495 7.8001L18.4395 3.9101C18.9995 3.3301 19.9995 3.3301 20.5595 3.9101Z"
                                    fill="#2eb9f2"
                                />
                            </svg>
                        </div>
                        <div class="flex w-full justify-between">
                            <div class="flex flex-col gap-1">
                                <div class="text-2xl font-bold text-white">Cebu Pacific (Cebgo)</div>
                                <div class="text-sm text-gray-200">{{ $t('howToGetHere.departsAtTerminal', { terminal: 4 }) }}</div>
                            </div>
                            <div class="flex items-center">
                                <svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M3.48706 3.5L14.6881 15.875L3.48806 28.5"
                                        stroke="white"
                                        stroke-width="7"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4 rounded-xl bg-skyblue p-4 shadow-lg md:w-1/2">
                        <div class="rounded-full bg-white p-4">
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M20.5595 3.9101C21.1495 4.5001 21.1495 5.4501 20.5595 6.0301L16.6695 9.9201L18.7895 19.1101L17.3795 20.5301L13.4995 13.1001L9.59945 17.0001L9.95945 19.4701L8.88945 20.5301L7.12945 17.3501L3.93945 15.5801L4.99945 14.5001L7.49945 14.8701L11.3695 11.0001L3.93945 7.0901L5.35945 5.6801L14.5495 7.8001L18.4395 3.9101C18.9995 3.3301 19.9995 3.3301 20.5595 3.9101Z"
                                    fill="#2eb9f2"
                                />
                            </svg>
                        </div>
                        <div class="flex w-full justify-between">
                            <div class="flex flex-col gap-1">
                                <div class="text-2xl font-bold text-white">PAL Express</div>
                                <div class="text-sm text-gray-200">{{ $t('howToGetHere.departsAtTerminal', { terminal: 2 }) }}</div>
                            </div>
                            <div class="flex items-center">
                                <svg width="19" height="32" viewBox="0 0 19 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M3.48706 3.5L14.6881 15.875L3.48806 28.5"
                                        stroke="white"
                                        stroke-width="7"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="my-4 items-start text-2xl font-bold">{{ $t('howToGetHere.airportInformation') }}</div>
                <div class="">
                    {{ $t('howToGetHere.airportDescription') }}
                </div>
            </div>
        </section>
        <AppFooter />
    </div>
</template>
