import { TypebotExport } from '../types/typebot';

export const SERASA_TYPEBOT_FLOW: TypebotExport = {
  version: "6",
  id: "ujbws1niei1uzb73w8p4cxxh",
  name: "Serasa",
  events: [
    {
      id: "tnkwz7pv0kkj4a4afdaqmnk4",
      outgoingEdgeId: "hqncbw165riu5hni1vjhuk8l",
      type: "start"
    }
  ],
  groups: [
    {
      id: "fftv95xsk687t93f8xbhqnl5",
      title: "Group #1",
      graphCoordinates: { x: 57, y: 174 },
      blocks: [
        {
          id: "pei7d5wscis1wrbqw8z6gg4b",
          outgoingEdgeId: "dkhwrnbiznvdwu2op8i7oegu",
          type: "image",
          content: {
            url: "https://i.postimg.cc/jqvRksCZ/57-90.png",
            localFallbackUrl: "/assets/images/57_90.png",
            alt: "Feirão Limpa Nome Serasa - Até 99% de desconto"
          }
        }
      ]
    },
    {
      id: "frpajz4gl67zkjkyjeqc9v9m",
      title: "Group #32",
      graphCoordinates: { x: 457, y: 149 },
      blocks: [
        {
          id: "rkcfdxt56vo0aigjvhwl5c77",
          outgoingEdgeId: "doligsvk50cky1r075qh49v8",
          type: "Wait",
          options: { secondsToWaitFor: "5" }
        }
      ]
    },
    {
      id: "ceavw59z409d06ivkjb788d6",
      title: "Group #29",
      graphCoordinates: { x: 841, y: 6 },
      blocks: [
        {
          id: "ule2wh96rqkop48r2u3y9dt6",
          outgoingEdgeId: "ilkp84vq545t84al7al6750i",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nO Feirão Limpa nome foi extendido para te ajudar a se livrar de uma vez por todas das suas dívidas.\n" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "dhrcnmcdn350pmogwr925xqa",
      title: "Group #3",
      graphCoordinates: { x: 1241, y: 356 },
      blocks: [
        {
          id: "osilaj0y2z3za0ahd9yohb8j",
          outgoingEdgeId: "n2c8cpy6zgp8rtbzskuyg9lf",
          type: "Wait",
          options: { secondsToWaitFor: "3" }
        }
      ]
    },
    {
      id: "pkmiwjyss1mc960uvirtjlqa",
      title: "Group #4",
      graphCoordinates: { x: 1329, y: -27 },
      blocks: [
        {
          id: "esx4sksuyrb9uxrgjziiiptu",
          outgoingEdgeId: "r9nymylhzpt39ttx1z8j3a4f",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nAqui na Serasa o atendimento é online, simples e rápido.\n" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "dvjs7r6enbe2pnvol94mh4en",
      title: "Group #5",
      graphCoordinates: { x: 1705, y: 360 },
      blocks: [
        {
          id: "yughgfemu8enzji6pxe2uqcj",
          outgoingEdgeId: "now0vj1tgafzw4ub5w6v54jt",
          type: "Wait",
          options: { secondsToWaitFor: "3" }
        }
      ]
    },
    {
      id: "do84kkz6nvhjz37xxh6064hy",
      title: "Group #7",
      graphCoordinates: { x: 2100, y: 87 },
      blocks: [
        {
          id: "av64dnj01w2phlpr3eu8iw6r",
          outgoingEdgeId: "p98a7ensq9ujwiyci2vzs9cb",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nNegocie dívidas com as seguintes empresas:\n" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "t3k2cz56yy763b8w16kmbkrn",
      title: "Group #7",
      graphCoordinates: { x: 2381, y: 428 },
      blocks: [
        {
          id: "vyppz31ev7yymait38trk9e4",
          outgoingEdgeId: "igatrmrxecc3vdtpoxdi16si",
          type: "image",
          content: {
            url: "https://s3.fr-par.scw.cloud/typebot/public/typebots/clkj56w0o0015mk0fmmr323pk/blocks/vyppz31ev7yymait38trk9e4?v=1690341019342",
            localFallbackUrl: "/assets/images/logos_empresas.png",
            alt: "Empresas e bancos parceiros com dívidas negociáveis"
          }
        }
      ]
    },
    {
      id: "cx16hy2br4c5jxkzxltwi842",
      title: "Group #9",
      graphCoordinates: { x: 2627, y: -30 },
      blocks: [
        {
          id: "tzearko4gfjmsm7ab5uflpjg",
          outgoingEdgeId: "q0wyaqdbbn8ooa7cvnsawj0p",
          type: "Wait",
          options: { secondsToWaitFor: "4" }
        }
      ]
    },
    {
      id: "s3d03g2q41dkrvhk0va6m41o",
      title: "Group #8",
      graphCoordinates: { x: 2846, y: 162 },
      blocks: [
        {
          id: "ovts5x4qwvoru8rk8xazs995",
          type: "text",
          content: {
            richText: [
              {
                id: "-vA2aSOMnK",
                type: "p",
                children: [
                  { text: "\nPara continuar, por favor informe seu CPF:" }
                ]
              }
            ]
          }
        },
        {
          id: "ts3qjg8xv3co8v31zfexjko4",
          outgoingEdgeId: "y7b0qxf861ogrph1q035705n",
          type: "text input",
          options: {
            labels: {
              placeholder: "Digite seu CPF",
              button: "Enviar"
            },
            variableId: "vcg7gkf1wp321a9r2sigo1aht",
            isLong: false
          }
        }
      ]
    },
    {
      id: "djmymy7dd6ppszxe796jfrug",
      title: "Group #12",
      graphCoordinates: { x: 3217, y: 419 },
      blocks: [
        {
          id: "ojzon7d8f2l99j5psz44q27c",
          outgoingEdgeId: "igvh5s6g4aqz4ov1q23tz6df",
          type: "Wait",
          options: { secondsToWaitFor: "2" }
        }
      ]
    },
    {
      id: "v5w117qpv55bzms2z2go2b4r",
      title: "Group #32",
      graphCoordinates: { x: 3538, y: 150 },
      blocks: [
        {
          id: "v88f8fzlwvibh07od4htp327",
          outgoingEdgeId: "wvluk2qczdia1gt9mcs8folu",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nOk, Agora me confirme seu nome completo:\n" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "a9ra8ohmtkgcv99hr65u56pz",
      title: "Group #31",
      graphCoordinates: { x: 4062, y: 82 },
      blocks: [
        {
          id: "ip1tjsgrln06tck0cpxrw560",
          outgoingEdgeId: "myj69mqxkyq8zismvlif6fci",
          type: "text input",
          options: {
            labels: {
              placeholder: "Digite seu nome completo...",
              button: "Enviar"
            },
            isLong: false
          }
        }
      ]
    },
    {
      id: "a4pcoel9kxzqrz0ksddwy692",
      title: "Group #33",
      graphCoordinates: { x: 4048, y: 278 },
      blocks: [
        {
          id: "as0g90htaw4byor4z25vyxme",
          outgoingEdgeId: "c4d8t7j3ruzgt95z7c63c72v",
          type: "Wait",
          options: { secondsToWaitFor: "3" }
        }
      ]
    },
    {
      id: "q0x5tuivwtoxp0aitzau9wim",
      title: "Group #34",
      graphCoordinates: { x: 3760, y: 582 },
      blocks: [
        {
          id: "hnf3nlh69gr6ymtpzdzh0v95",
          outgoingEdgeId: "enev9cntocrnzwlmfd6anasq",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "Aguarde..." }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "sloh0drmazf2y7s44no34w8n",
      title: "Group #35",
      graphCoordinates: { x: 3971, y: 787 },
      blocks: [
        {
          id: "bh8c957fkcsj5h984kijbk7y",
          outgoingEdgeId: "e28p0lp73zp6zx1zc2eue2r7",
          type: "Wait",
          options: { secondsToWaitFor: "2" }
        }
      ]
    },
    {
      id: "enparcethw975reqforwyy3b",
      title: "Group #13",
      graphCoordinates: { x: 4336, y: 434 },
      blocks: [
        {
          id: "pzmdfdn97avrc1pxj4xp2aud",
          outgoingEdgeId: "jqtvp5sm7wmzayv1emsu7cer",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nPor favor, aguarde enquanto nosso sistema analisa as informações.." }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "ep0iw1e1wyrf6d7y4qz8v19r",
      title: "Group #15",
      graphCoordinates: { x: 4425, y: 725 },
      blocks: [
        {
          id: "cz19fohyotc0gcapjajlp7d4",
          outgoingEdgeId: "p5z9a8ohs3qoo8ezoibtp7rm",
          type: "Wait",
          options: { secondsToWaitFor: "2" }
        }
      ]
    },
    {
      id: "trj837wxhsy2lpapti4acjh3",
      title: "Group #14",
      graphCoordinates: { x: 4555, y: 135 },
      blocks: [
        {
          id: "k2mzpbkvu9z4y7gluqvee2hk",
          outgoingEdgeId: "o87mtpcxedf17be8mzfck5zc",
          type: "image",
          content: {
            url: "https://s3.fr-par.scw.cloud/typebot/public/typebots/clkj56w0o0015mk0fmmr323pk/blocks/k2mzpbkvu9z4y7gluqvee2hk?v=1690341747209",
            localFallbackUrl: "/assets/images/analise_dados.png",
            alt: "Sistema em análise e verificação dos dados"
          }
        }
      ]
    },
    {
      id: "k478t7ltfx7jyqx4ouswhhmw",
      title: "Group #34",
      graphCoordinates: { x: 4806, y: 504 },
      blocks: [
        {
          id: "lcb8p4nfkj9peqh3b9h0zyru",
          outgoingEdgeId: "clq50gi3jdvcso61irplyp2s",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "Dados Confirmados!" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "era5vk98phulg2yf5med271r",
      title: "Group #17",
      graphCoordinates: { x: 4866, y: 762 },
      blocks: [
        {
          id: "z3661w2d6v31hev7we8tanuc",
          outgoingEdgeId: "igrs8courl6oxyw2v5x0ihvx",
          type: "Wait",
          options: { secondsToWaitFor: "5" }
        }
      ]
    },
    {
      id: "id0qmjsvaf2yovwwqw8yschz",
      title: "Group #16",
      graphCoordinates: { x: 5208, y: 545 },
      blocks: [
        {
          id: "ediw3kt5xuv1o7tqj3rqbdx4",
          outgoingEdgeId: "mz0rmbm0uk9hlc6xtr02m9sb",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nIndentificamos " },
                  { bold: true, text: "pendências" },
                  { text: " no sistema relacionadas a valores que variam entre " },
                  { bold: true, text: "R$898,74 a R$9.742,94 " },
                  { text: "no seu CPF {{CPF}}. De acordo com nossos registros, a situação está atualmente" },
                  { bold: true, text: " Negativada" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "zvvtkkxdumlunzzttnll47qu",
      title: "Group #18",
      graphCoordinates: { x: 5533, y: 376 },
      blocks: [
        {
          id: "bqoiovv8785yfwtt6k1uajpe",
          outgoingEdgeId: "ymjqpgah50sqrkl7ab254c1v",
          type: "Wait",
          options: { secondsToWaitFor: "4" }
        }
      ]
    },
    {
      id: "q654pg13et24u2el2iwnstr5",
      title: "Group #19",
      graphCoordinates: { x: 5873, y: 104 },
      blocks: [
        {
          id: "yr995ukgt1n0nl6xh6ht1wh1",
          outgoingEdgeId: "yrw7u0biyma1jdudxg6pozm9",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nBoas notícias, " },
                  { bold: true, text: "SOMENTE HOJE" },
                  { text: " você recebeu um " },
                  { bold: true, text: "SUPER DESCONTO de 99%" },
                  { text: "  para quitar sua dívida" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "knwl9kj1su65v3npi98fdl9o",
      title: "Group #20",
      graphCoordinates: { x: 6181, y: 425 },
      blocks: [
        {
          id: "axg7onixubrgem830pbqzuoh",
          outgoingEdgeId: "xd6ekgzrtuy0apvvoa7hju7s",
          type: "Wait",
          options: { secondsToWaitFor: "4" }
        }
      ]
    },
    {
      id: "b0zho14ztlnmneytjurkk0um",
      title: "Group #21",
      graphCoordinates: { x: 6593, y: 255 },
      blocks: [
        {
          id: "b3cl8q3e5k3x0ie0lo9z65nz",
          outgoingEdgeId: "suo9ctwnctt5txs1knemypex",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nVocê gostaria de " },
                  { bold: true, text: "quitar sua dívida por apenas R$ 47,90 à vista " },
                  { text: "e ter seu " },
                  { bold: true, text: "nome limpo novamente" },
                  { text: "?" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "z9n3h66cwv4izq1ub0jj3jwh",
      title: "Group #24",
      graphCoordinates: { x: 7088, y: 535 },
      blocks: [
        {
          id: "y6wuxs5yecghj1lyp34u891k",
          type: "choice input",
          items: [
            {
              id: "bpb70iwc7ofta1im2fgae4sm",
              outgoingEdgeId: "qk2jw58y5t4s690i4ob6rid6",
              content: "Sim, quero quitar minha dívida"
            }
          ],
          options: {
            isMultipleChoice: false,
            buttonLabel: "Send",
            isSearchable: false,
            searchInputPlaceholder: "Filter the options..."
          }
        }
      ]
    },
    {
      id: "bf7xhic03lqutdrl7x0885p4",
      title: "Group #24",
      graphCoordinates: { x: 7591, y: 704 },
      blocks: [
        {
          id: "mmfgxremziixk0yam5ffus7n",
          outgoingEdgeId: "shv8wh8upzyezxv7g7d8spre",
          type: "Wait",
          options: { secondsToWaitFor: "2" }
        }
      ]
    },
    {
      id: "ld28hauu6tmhyeuovcryzgcv",
      title: "Group #25",
      graphCoordinates: { x: 7870, y: 286 },
      blocks: [
        {
          id: "jmez1sdt7x13w9h8yh83efmn",
          outgoingEdgeId: "ffpeky4ot4fd55goo8lzmqfo",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nLembrando que o não pagamento do acordo pode ocasionar restrições ainda maiores em seu CPF" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "wg46a86myggm0p59l5tvsss2",
      title: "Group #26",
      graphCoordinates: { x: 8159, y: 508 },
      blocks: [
        {
          id: "upbc2abwar20abmyyjv2x1at",
          outgoingEdgeId: "r5vrt3dwqhc5v3zc8sgpoa3x",
          type: "Wait",
          options: { secondsToWaitFor: "3" }
        }
      ]
    },
    {
      id: "rzif6x8mcqfirrws3kb9bqzb",
      title: "Group #27",
      graphCoordinates: { x: 8526, y: 366 },
      blocks: [
        {
          id: "zvjgr9f5nr9xbgb2efep4exz",
          outgoingEdgeId: "xc80iu7xxqfishhwztgr34oz",
          type: "text",
          content: {
            richText: [
              {
                type: "p",
                children: [
                  { text: "\nApós o pagamento, o Serasa pede até 2 horas para quitar suas dívidas com os credores e você terá seu CPF regularizado novamente" }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: "tm9q0q92paqqrubynti8jbqq",
      title: "Group #28",
      graphCoordinates: { x: 8976, y: 587 },
      blocks: [
        {
          id: "ggewi6thu53t2j004cc7gou9",
          type: "choice input",
          items: [
            {
              id: "ysdbj238lpk476xs0jsfbpzm",
              outgoingEdgeId: "kx9pzag7kftd1k1kx7zrrp9d",
              content: "QUERO LIMPAR MEU NOME"
            }
          ],
          options: {
            isMultipleChoice: false,
            buttonLabel: "Send",
            isSearchable: false,
            searchInputPlaceholder: "Filter the options..."
          }
        }
      ]
    },
    {
      id: "jlpg21wi38lvw67j7qzzcbqk",
      title: "Group #28",
      graphCoordinates: { x: 9311, y: 663 },
      blocks: [
        {
          id: "luqujtsm8t0sbvzryfjn7j6o",
          type: "Redirect",
          options: {
            url: "https://checkout.pagamentosimples.icu/w0utkmjg",
            isNewTab: false
          }
        }
      ]
    }
  ],
  edges: [
    { id: "hqncbw165riu5hni1vjhuk8l", from: { eventId: "tnkwz7pv0kkj4a4afdaqmnk4" }, to: { groupId: "fftv95xsk687t93f8xbhqnl5" } },
    { id: "dkhwrnbiznvdwu2op8i7oegu", from: { blockId: "pei7d5wscis1wrbqw8z6gg4b" }, to: { groupId: "frpajz4gl67zkjkyjeqc9v9m", blockId: "rkcfdxt56vo0aigjvhwl5c77" } },
    { id: "doligsvk50cky1r075qh49v8", from: { blockId: "rkcfdxt56vo0aigjvhwl5c77" }, to: { groupId: "ceavw59z409d06ivkjb788d6" } },
    { id: "ilkp84vq545t84al7al6750i", from: { blockId: "ule2wh96rqkop48r2u3y9dt6" }, to: { groupId: "dhrcnmcdn350pmogwr925xqa" } },
    { id: "n2c8cpy6zgp8rtbzskuyg9lf", from: { blockId: "osilaj0y2z3za0ahd9yohb8j" }, to: { groupId: "pkmiwjyss1mc960uvirtjlqa" } },
    { id: "r9nymylhzpt39ttx1z8j3a4f", from: { blockId: "esx4sksuyrb9uxrgjziiiptu" }, to: { groupId: "dvjs7r6enbe2pnvol94mh4en", blockId: "yughgfemu8enzji6pxe2uqcj" } },
    { id: "now0vj1tgafzw4ub5w6v54jt", from: { blockId: "yughgfemu8enzji6pxe2uqcj" }, to: { groupId: "do84kkz6nvhjz37xxh6064hy" } },
    { id: "p98a7ensq9ujwiyci2vzs9cb", from: { blockId: "av64dnj01w2phlpr3eu8iw6r" }, to: { groupId: "t3k2cz56yy763b8w16kmbkrn" } },
    { id: "igatrmrxecc3vdtpoxdi16si", from: { blockId: "vyppz31ev7yymait38trk9e4" }, to: { groupId: "cx16hy2br4c5jxkzxltwi842" } },
    { id: "q0wyaqdbbn8ooa7cvnsawj0p", from: { blockId: "tzearko4gfjmsm7ab5uflpjg" }, to: { groupId: "s3d03g2q41dkrvhk0va6m41o" } },
    { id: "y7b0qxf861ogrph1q035705n", from: { blockId: "ts3qjg8xv3co8v31zfexjko4" }, to: { groupId: "djmymy7dd6ppszxe796jfrug", blockId: "ojzon7d8f2l99j5psz44q27c" } },
    { id: "igvh5s6g4aqz4ov1q23tz6df", from: { blockId: "ojzon7d8f2l99j5psz44q27c" }, to: { groupId: "v5w117qpv55bzms2z2go2b4r" } },
    { id: "wvluk2qczdia1gt9mcs8folu", from: { blockId: "v88f8fzlwvibh07od4htp327" }, to: { groupId: "a9ra8ohmtkgcv99hr65u56pz" } },
    { id: "myj69mqxkyq8zismvlif6fci", from: { blockId: "ip1tjsgrln06tck0cpxrw560" }, to: { groupId: "a4pcoel9kxzqrz0ksddwy692" } },
    { id: "c4d8t7j3ruzgt95z7c63c72v", from: { blockId: "as0g90htaw4byor4z25vyxme" }, to: { groupId: "q0x5tuivwtoxp0aitzau9wim" } },
    { id: "enev9cntocrnzwlmfd6anasq", from: { blockId: "hnf3nlh69gr6ymtpzdzh0v95" }, to: { groupId: "sloh0drmazf2y7s44no34w8n" } },
    { id: "e28p0lp73zp6zx1zc2eue2r7", from: { blockId: "bh8c957fkcsj5h984kijbk7y" }, to: { groupId: "enparcethw975reqforwyy3b", blockId: "pzmdfdn97avrc1pxj4xp2aud" } },
    { id: "jqtvp5sm7wmzayv1emsu7cer", from: { blockId: "pzmdfdn97avrc1pxj4xp2aud" }, to: { groupId: "ep0iw1e1wyrf6d7y4qz8v19r" } },
    { id: "p5z9a8ohs3qoo8ezoibtp7rm", from: { blockId: "cz19fohyotc0gcapjajlp7d4" }, to: { groupId: "trj837wxhsy2lpapti4acjh3" } },
    { id: "o87mtpcxedf17be8mzfck5zc", from: { blockId: "k2mzpbkvu9z4y7gluqvee2hk" }, to: { groupId: "k478t7ltfx7jyqx4ouswhhmw", blockId: "lcb8p4nfkj9peqh3b9h0zyru" } },
    { id: "clq50gi3jdvcso61irplyp2s", from: { blockId: "lcb8p4nfkj9peqh3b9h0zyru" }, to: { groupId: "era5vk98phulg2yf5med271r" } },
    { id: "igrs8courl6oxyw2v5x0ihvx", from: { blockId: "z3661w2d6v31hev7we8tanuc" }, to: { groupId: "id0qmjsvaf2yovwwqw8yschz", blockId: "ediw3kt5xuv1o7tqj3rqbdx4" } },
    { id: "mz0rmbm0uk9hlc6xtr02m9sb", from: { blockId: "ediw3kt5xuv1o7tqj3rqbdx4" }, to: { groupId: "zvvtkkxdumlunzzttnll47qu", blockId: "bqoiovv8785yfwtt6k1uajpe" } },
    { id: "ymjqpgah50sqrkl7ab254c1v", from: { blockId: "bqoiovv8785yfwtt6k1uajpe" }, to: { groupId: "q654pg13et24u2el2iwnstr5" } },
    { id: "yrw7u0biyma1jdudxg6pozm9", from: { blockId: "yr995ukgt1n0nl6xh6ht1wh1" }, to: { groupId: "knwl9kj1su65v3npi98fdl9o" } },
    { id: "xd6ekgzrtuy0apvvoa7hju7s", from: { blockId: "axg7onixubrgem830pbqzuoh" }, to: { groupId: "b0zho14ztlnmneytjurkk0um" } },
    { id: "suo9ctwnctt5txs1knemypex", from: { blockId: "b3cl8q3e5k3x0ie0lo9z65nz" }, to: { groupId: "z9n3h66cwv4izq1ub0jj3jwh", blockId: "y6wuxs5yecghj1lyp34u891k" } },
    { id: "qk2jw58y5t4s690i4ob6rid6", from: { blockId: "y6wuxs5yecghj1lyp34u891k", itemId: "bpb70iwc7ofta1im2fgae4sm" }, to: { groupId: "bf7xhic03lqutdrl7x0885p4" } },
    { id: "shv8wh8upzyezxv7g7d8spre", from: { blockId: "mmfgxremziixk0yam5ffus7n" }, to: { groupId: "ld28hauu6tmhyeuovcryzgcv" } },
    { id: "ffpeky4ot4fd55goo8lzmqfo", from: { blockId: "jmez1sdt7x13w9h8yh83efmn" }, to: { groupId: "wg46a86myggm0p59l5tvsss2", blockId: "upbc2abwar20abmyyjv2x1at" } },
    { id: "r5vrt3dwqhc5v3zc8sgpoa3x", from: { blockId: "upbc2abwar20abmyyjv2x1at" }, to: { groupId: "rzif6x8mcqfirrws3kb9bqzb" } },
    { id: "xc80iu7xxqfishhwztgr34oz", from: { blockId: "zvjgr9f5nr9xbgb2efep4exz" }, to: { groupId: "tm9q0q92paqqrubynti8jbqq" } },
    { id: "kx9pzag7kftd1k1kx7zrrp9d", from: { blockId: "ggewi6thu53t2j004cc7gou9", itemId: "ysdbj238lpk476xs0jsfbpzm" }, to: { groupId: "jlpg21wi38lvw67j7qzzcbqk" } }
  ],
  variables: [
    { id: "vjxld1yw25lx0tmgwht7uzzd0", name: "Redirect" },
    { id: "vcg7gkf1wp321a9r2sigo1aht", name: "CPF", isSessionVariable: false }
  ],
  theme: {
    general: {
      font: "Open Sans",
      background: {
        type: "Color",
        content: "#ffffff"
      }
    },
    chat: {
      hostAvatar: {
        isEnabled: true,
        url: "/assets/images/hostAvatar.png"
      },
      hostBubbles: {
        backgroundColor: "#F7F8FF",
        color: "#303235"
      },
      guestBubbles: {
        backgroundColor: "#27a05d",
        color: "#FFFFFF"
      },
      buttons: {
        backgroundColor: "#d31279",
        color: "#FFFFFF"
      },
      inputs: {
        backgroundColor: "#FFFFFF",
        color: "#303235",
        placeholderColor: "#9095A0"
      }
    }
  },
  settings: {
    typingEmulation: {
      enabled: true,
      speed: 300,
      maxDelay: 1.5
    }
  }
};
